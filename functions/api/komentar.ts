/*
  API guestbook (Cloudflare Pages Functions + D1).
  GET  /api/komentar?sebelum=<id>  → { total, data: [{ id, nama, isi, waktu, foto }], lagi }
  POST /api/komentar  multipart/form-data { nama, isi, situs, foto? } (JSON juga diterima)  → { ok, data }
  - foto: opsional, sudah dipotong & dikecilkan di perangkat pengunjung; maks 300 KB, JPEG/WebP/PNG
    (dicek dari isi file, bukan dari namanya). Ditampilkan lewat /api/foto/<id>.
  - "situs" adalah jebakan bot (kolom tersembunyi): kalau terisi, pura-pura sukses.
  - Batas: nama 2–40 huruf, komentar 2–400 huruf, tanpa tautan, 1 komentar / 45 detik, 8 / hari per pengunjung.
  - IP tidak disimpan; yang disimpan hanya hash-nya (untuk batas kirim). Hash memakai garam rahasia
    GARAM_IP (secret Cloudflare), supaya IP tidak bisa ditebak ulang walau isi database bocor.
    Pasang sekali: npx wrangler pages secret put GARAM_IP --project-name farhanarifin
  - Batas kirim dicek DI DALAM perintah INSERT (satu langkah), jadi kiriman serentak tidak bisa lolos.
  Sembunyikan foto saja: ... --command "UPDATE komentar SET ada_foto=0 WHERE id=123"
  Sembunyikan komentar: npx wrangler d1 execute farhan-guestbook --remote --command "UPDATE komentar SET tampil=0 WHERE id=123"
*/
interface Env {
  DB?: D1Database;
  GARAM_IP?: string;
}
type Ctx = { request: Request; env: Env };

const BATAS = 12;
const MAKS_FOTO = 300_000;

/** Kenali jenis gambar dari byte awalnya (tanda tangan file). */
function jenisGambar(b: Uint8Array): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png';
  if (String.fromCharCode(...b.slice(0, 4)) === 'RIFF' && String.fromCharCode(...b.slice(8, 12)) === 'WEBP') return 'image/webp';
  return null;
}
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
    },
  });

const rapikan = (s: unknown, maks: number) =>
  String(s ?? '')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maks + 1);

async function hash(teks: string, garam = 'farhan-guestbook:') {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(garam + teks));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

export const onRequestGet = async ({ request, env }: Ctx) => {
  if (!env.DB) return json({ error: 'Guestbook belum aktif.' }, 503);
  const sebelum = Number(new URL(request.url).searchParams.get('sebelum')) || 2 ** 53;
  const [{ results }, total] = await Promise.all([
    env.DB.prepare('SELECT id, nama, isi, waktu, ada_foto AS foto FROM komentar WHERE tampil = 1 AND id < ? ORDER BY id DESC LIMIT ?')
      .bind(sebelum, BATAS + 1)
      .all(),
    env.DB.prepare('SELECT COUNT(*) AS n FROM komentar WHERE tampil = 1').first<{ n: number }>('n'),
  ]);
  return json({ total: total ?? 0, data: results.slice(0, BATAS), lagi: results.length > BATAS });
};

export const onRequestPost = async ({ request, env }: Ctx) => {
  if (!env.DB) return json({ error: 'Guestbook belum aktif.' }, 503);
  const asal = request.headers.get('origin');
  // Browser selalu mengirim Origin saat POST; kosong, 'null', atau situs lain = ditolak
  if (asal !== new URL(request.url).origin) return json({ error: 'Asal tidak dikenal.' }, 403);
  // Browser selalu mengirim content-length; tanpa itu ukuran kiriman tidak bisa dibatasi sebelum dibaca.
  const panjang = Number(request.headers.get('content-length'));
  if (!panjang) return json({ error: 'Format salah.' }, 411);
  if (panjang > MAKS_FOTO + 8000) return json({ error: 'Fotonya terlalu besar.' }, 413);

  let body: Record<string, unknown> = {};
  let foto: Uint8Array | null = null;
  let tipeFoto = '';
  try {
    if ((request.headers.get('content-type') || '').includes('multipart/form-data')) {
      const fd = await request.formData();
      for (const k of ['nama', 'isi', 'situs']) body[k] = fd.get(k);
      const f = fd.get('foto');
      if (f && typeof f !== 'string' && f.size > 0) {
        if (f.size > MAKS_FOTO) return json({ error: 'Fotonya terlalu besar.' }, 413);
        foto = new Uint8Array(await f.arrayBuffer());
        tipeFoto = jenisGambar(foto) ?? '';
        if (!tipeFoto) return json({ error: 'Format foto belum didukung. Pakai JPG atau PNG, ya.' }, 422);
      }
    } else body = ((await request.json()) as Record<string, unknown> | null) ?? {};
  } catch {
    return json({ error: 'Format salah.' }, 400);
  }
  const nama = rapikan(body.nama, 40);
  const isi = rapikan(body.isi, 400);
  if (rapikan(body.situs, 100)) return json({ ok: true, data: { id: 0, nama, isi, waktu: Date.now(), foto: 0 } }); // bot
  if (nama.length < 2 || nama.length > 40) return json({ error: 'Nama 2–40 huruf, ya.' }, 422);
  if (isi.length < 2 || isi.length > 400) return json({ error: 'Komentar 2–400 huruf, ya.' }, 422);
  if (/(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|xyz|io|id|ly|me)\b)/i.test(nama + ' ' + isi))
    return json({ error: 'Tautan belum boleh dikirim di sini.' }, 422);

  const ip = await hash(request.headers.get('cf-connecting-ip') || 'lokal', env.GARAM_IP);
  const kini = Date.now();
  const hitung = await env.DB.prepare(
    'SELECT SUM(waktu > ?) AS baru, SUM(waktu > ?) AS hari FROM komentar WHERE ip = ? AND waktu > ?',
  )
    .bind(kini - 45_000, kini - 86_400_000, ip, kini - 86_400_000)
    .first<{ baru: number | null; hari: number | null }>();
  if ((hitung?.baru ?? 0) > 0) return json({ error: 'Pelan-pelan 🙂 tunggu sebentar sebelum kirim lagi.' }, 429);
  if ((hitung?.hari ?? 0) >= 8) return json({ error: 'Batas komentar hari ini sudah tercapai. Makasih banyak!' }, 429);

  // Batas dicek lagi di dalam INSERT: D1 menjalankan penulisan satu per satu, jadi kiriman serentak tidak lolos.
  const r = await env.DB.prepare(
    `INSERT INTO komentar (nama, isi, waktu, ip, ada_foto)
     SELECT ?, ?, ?, ?, ?
     WHERE (SELECT COUNT(*) FROM komentar WHERE ip = ? AND waktu > ?) = 0
       AND (SELECT COUNT(*) FROM komentar WHERE ip = ? AND waktu > ?) < 8
     RETURNING id`,
  )
    .bind(nama, isi, kini, ip, foto ? 1 : 0, ip, kini - 45_000, ip, kini - 86_400_000)
    .first<{ id: number }>();
  const id = r?.id ?? 0;
  if (!id) return json({ error: 'Pelan-pelan 🙂 tunggu sebentar sebelum kirim lagi.' }, 429);
  if (foto && id) await env.DB.prepare('INSERT INTO foto (id, tipe, data) VALUES (?, ?, ?)').bind(id, tipeFoto, foto).run();
  return json({ ok: true, data: { id, nama, isi, waktu: kini, foto: foto ? 1 : 0 } }, 201);
};
