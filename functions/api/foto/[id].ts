/*
  GET /api/foto/<id> → foto profil komentar (hanya kalau komentarnya tampil & fotonya tidak disembunyikan).
  Disimpan di tabel D1 "foto" (lihat migrations/0002_foto.sql).
*/
interface Env {
  DB?: D1Database;
}
type Ctx = { params: { id?: string }; env: Env };

export const onRequestGet = async ({ params, env }: Ctx) => {
  const id = Number(params.id);
  if (!env.DB || !Number.isInteger(id) || id < 1) return new Response('Tidak ada', { status: 404 });
  const r = await env.DB.prepare(
    'SELECT f.tipe AS tipe, f.data AS data FROM foto f JOIN komentar k ON k.id = f.id WHERE f.id = ? AND k.tampil = 1 AND k.ada_foto = 1',
  )
    .bind(id)
    .first<{ tipe: string; data: ArrayBuffer | number[] }>();
  if (!r) return new Response('Tidak ada', { status: 404, headers: { 'cache-control': 'no-store' } });
  const isi = r.data instanceof ArrayBuffer ? r.data : new Uint8Array(r.data);
  return new Response(isi, {
    headers: {
      'content-type': r.tipe,
      'cache-control': 'public, max-age=3600',
      'x-content-type-options': 'nosniff',
      'content-security-policy': "default-src 'none'",
    },
  });
};
