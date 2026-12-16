/*
  Bagian "Say hi":
  1. Form pesan → membuka WhatsApp dengan teks yang sudah tersusun (tidak lewat server).
  2. Guestbook → GET/POST /api/komentar (functions/api/komentar.ts). Teks komentar selalu
     dipasang sebagai textContent (bukan HTML) supaya aman.
*/

// ---------- 1. Pesan ke WhatsApp ----------
document.querySelectorAll<HTMLFormElement>('[data-form-wa]').forEach((f) =>
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const d = new FormData(f);
    const teks = `Halo Farhan, saya ${String(d.get('nama')).trim()}.\n\n${String(d.get('pesan')).trim()}\n\n(dari portofolio farhanarifin.pages.dev)`;
    window.open(`${f.dataset.wa}?text=${encodeURIComponent(teks)}`, '_blank', 'noopener');
  }),
);

// ---------- 2. Berikan Komentar (guestbook) ----------
import { buatAvatar } from './avatar';
import { pasangFoto } from './potong';

const akar = document.querySelector<HTMLElement>('[data-guestbook]');
type Komentar = { id: number; nama: string; isi: string; waktu: number; foto?: number };

if (akar) {
  const $ = <T extends Element = HTMLElement>(s: string) => akar.querySelector<T>(s)!;
  const form = $<HTMLFormElement>('[data-tamu-form]');
  const daftar = $('[data-tamu-daftar]');
  const kosong = $('[data-tamu-kosong]');
  const lagi = $<HTMLButtonElement>('[data-tamu-lagi]');
  const status = $('[data-tamu-status]');
  const jumlah = $('[data-tamu-jumlah]');
  const sisa = $('[data-tamu-sisa]');
  const kirim = $<HTMLButtonElement>('[data-tamu-kirim]');
  const isi = form.elements.namedItem('isi') as HTMLTextAreaElement;
  const nama = form.elements.namedItem('nama') as HTMLInputElement;
  const KUNCI_NAMA = 'farhan-tamu-nama';
  let total = 0;
  let terakhir = 0;
  let aktif = false;

  try {
    nama.value = localStorage.getItem(KUNCI_NAMA) ?? '';
  } catch {
    /* abaikan */
  }

  const rtf = new Intl.RelativeTimeFormat('id', { numeric: 'auto' });
  const kapan = (ms: number) => {
    const d = (ms - Date.now()) / 1000;
    const satuan: [Intl.RelativeTimeFormatUnit, number][] = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [u, s] of satuan) if (Math.abs(d) >= s) return rtf.format(Math.round(d / s), u);
    return 'baru saja';
  };

  const kartu = (k: Komentar, baru = false) => {
    const li = document.createElement('li');
    li.className = 'tamu__item' + (baru ? ' baru' : '');
    const av = buatAvatar(k);
    const meta = document.createElement('div');
    meta.className = 'tamu__meta';
    const n = document.createElement('span');
    n.className = 'tamu__nama';
    n.textContent = k.nama;
    const w = document.createElement('time');
    w.className = 'tamu__waktu';
    w.dateTime = new Date(k.waktu).toISOString();
    w.textContent = kapan(k.waktu);
    meta.append(n, w);
    const p = document.createElement('p');
    p.className = 'tamu__isi';
    p.textContent = k.isi;
    li.append(av, meta, p);
    return li;
  };

  const tulisJumlah = () => (jumlah.textContent = total ? `(${total})` : '');
  const pesan = (t: string, jenis: '' | 'galat' | 'sukses' = '') => {
    status.textContent = t;
    status.className = 'tamu__status' + (jenis ? ' ' + jenis : '');
  };

  async function muat(sebelum?: number) {
    try {
      const r = await fetch('/api/komentar' + (sebelum ? `?sebelum=${sebelum}` : ''), { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      const j: { total: number; data: Komentar[]; lagi: boolean } = await r.json();
      if (!sebelum) daftar.textContent = '';
      j.data.forEach((k) => daftar.append(kartu(k)));
      total = j.total;
      terakhir = j.data.at(-1)?.id ?? terakhir;
      tulisJumlah();
      kosong.hidden = total > 0;
      lagi.hidden = !j.lagi;
      aktif = true;
    } catch {
      daftar.textContent = '';
      kosong.hidden = false;
      kosong.textContent = 'Guestbook sedang disiapkan. Sementara itu, silakan sapa saya lewat WhatsApp atau Instagram 🙏';
      form.querySelectorAll<HTMLElement>('input, textarea, button').forEach((el) => ((el as HTMLButtonElement).disabled = true));
    }
  }

  // muat saat bagian hampir terlihat (tidak membebani tampilan awal)
  new IntersectionObserver(
    ([e], o) => {
      if (e.isIntersecting) {
        o.disconnect();
        muat();
      }
    },
    { rootMargin: '400px' },
  ).observe(akar);

  lagi.addEventListener('click', () => muat(terakhir));

  // ---- Kartu pratinjau: contoh bergantian → pratinjau milik pengunjung saat mulai mengisi ----
  const pr = $('[data-tamu-pratinjau]');
  const prItem = pr.querySelector<HTMLElement>('.tamu__item--pratinjau')!;
  const prLabel = $('[data-pratinjau-label]');
  const prNama = $('[data-pratinjau-nama]');
  const prIsi = $('[data-pratinjau-isi]');
  let prAv = $('[data-pratinjau-av]');
  const contoh: { nama: string; isi: string }[] = JSON.parse(pr.dataset.contoh || '[]');
  let urutContoh = 0;
  let fotoBlob: Blob | null = null;
  let fotoUrl = '';

  const gantiAv = (el: HTMLElement) => {
    el.setAttribute('data-pratinjau-av', '');
    prAv.replaceWith(el);
    prAv = el;
  };
  const tampilkan = (n: string, t: string, src = '') => {
    prNama.textContent = n;
    prIsi.textContent = t;
    const av = buatAvatar({ id: 0, nama: n, src });
    av.setAttribute('tabindex', '-1');
    gantiAv(av);
  };
  const milik = () => !!(nama.value.trim() || isi.value.trim() || fotoBlob);
  const perbaruiPratinjau = () => {
    if (!milik()) {
      pr.classList.remove('milik');
      prLabel.textContent = 'Contoh komentar';
      const c = contoh[urutContoh % contoh.length];
      if (c) tampilkan(c.nama, c.isi);
      return;
    }
    pr.classList.add('milik');
    prLabel.textContent = 'Pratinjau komentarmu';
    tampilkan(nama.value.trim() || 'Namamu', isi.value.trim() || 'Komentarmu akan tampil seperti ini…', fotoUrl);
  };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    setInterval(() => {
      if (milik() || document.hidden || contoh.length < 2) return;
      prItem.classList.add('ganti');
      setTimeout(() => {
        urutContoh++;
        perbaruiPratinjau();
        prItem.classList.remove('ganti');
      }, 350);
    }, 4200);
  nama.addEventListener('input', perbaruiPratinjau);
  isi.addEventListener('input', () => {
    sisa.textContent = `${isi.value.length}/400`;
    perbaruiPratinjau();
  });

  // ---- Foto profil (opsional): pilih → atur/crop → dipakai ----
  const fotoKosong = $('[data-foto-pratinjau]').innerHTML;
  const fotoTombol = $<HTMLButtonElement>('[data-foto-pilih]');
  const fotoHapus = $<HTMLButtonElement>('[data-foto-hapus]');
  const fotoAksi = $('[data-foto-aksi]');
  const setFoto = (blob: Blob | null) => {
    if (fotoUrl) URL.revokeObjectURL(fotoUrl);
    fotoBlob = blob;
    fotoUrl = blob ? URL.createObjectURL(blob) : '';
    const wadah = $('[data-foto-pratinjau]');
    if (blob) {
      const img = document.createElement('img');
      img.src = fotoUrl;
      img.alt = '';
      wadah.replaceChildren(img);
    } else wadah.innerHTML = fotoKosong;
    fotoTombol.classList.toggle('ada', !!blob);
    fotoHapus.hidden = !blob;
    fotoAksi.textContent = blob ? 'Ganti foto profil' : 'Pilih foto profil';
    perbaruiPratinjau();
  };
  pasangFoto(akar, {
    tombol: fotoTombol,
    input: $<HTMLInputElement>('[data-foto-input]'),
    dialog: $<HTMLDialogElement>('[data-potong]'),
    galat: (t) => pesan(t, 'galat'),
    jadi: (b) => {
      setFoto(b);
      pesan('');
    },
  });
  fotoHapus.addEventListener('click', () => setFoto(null));
  perbaruiPratinjau();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!aktif) return;
    const d = new FormData(form);
    const data = { nama: String(d.get('nama') ?? '').trim(), isi: String(d.get('isi') ?? '').trim(), situs: String(d.get('situs') ?? '') };
    const kiriman = new FormData();
    kiriman.set('nama', data.nama);
    kiriman.set('isi', data.isi);
    kiriman.set('situs', data.situs);
    if (fotoBlob) kiriman.set('foto', fotoBlob, 'foto' + (fotoBlob.type === 'image/webp' ? '.webp' : '.jpg'));
    if (data.nama.length < 2) return pesan('Isi nama terlebih dahulu, minimal 2 huruf.', 'galat'), nama.focus();
    if (data.isi.length < 2) return pesan('Komentarnya belum diisi 🙂', 'galat'), isi.focus();
    kirim.disabled = true;
    pesan('Mengirim…');
    try {
      const r = await fetch('/api/komentar', { method: 'POST', body: kiriman });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Belum berhasil terkirim. Silakan coba lagi sebentar lagi.');
      try {
        localStorage.setItem(KUNCI_NAMA, data.nama);
      } catch {
        /* abaikan */
      }
      daftar.prepend(kartu(j.data, true));
      if (j.data?.id) document.dispatchEvent(new CustomEvent("tamu:baru", { detail: j.data }));
      daftar.scrollTo({ top: 0, behavior: 'smooth' });
      total += 1;
      tulisJumlah();
      kosong.hidden = true;
      isi.value = '';
      setFoto(null);
      isi.dispatchEvent(new Event('input'));
      pesan(j.data?.id ? `Terima kasih! Komentarmu tercatat sebagai #${String(j.data.id).padStart(3, '0')} 🙌` : 'Terima kasih sudah berkunjung! 🙌', 'sukses');
    } catch (err) {
      pesan((err as Error).message, 'galat');
    } finally {
      kirim.disabled = false;
    }
  });
}
