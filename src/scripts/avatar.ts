/*
  Avatar komentar ala foto profil Instagram:
  - ada foto → lingkaran bercincin gradasi, gambar HD (480 px) dari /api/foto/<id>, bisa diklik → diperbesar.
  - tanpa foto → lingkaran berwarna dengan huruf depan nama.
  Dipakai guestbook.ts (Berikan Komentar) dan ulasan.ts (papan ulasan).
*/
export type DataAvatar = { id: number; nama: string; foto?: number | boolean; src?: string };

export const hue = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

let lihat: HTMLDialogElement | null = null;

/** Jendela pembesar foto profil (dibuat sekali saat pertama dibutuhkan). */
function bukaFoto(src: string, nama: string) {
  if (!lihat) {
    lihat = document.createElement('dialog');
    lihat.className = 'ig-lihat';
    lihat.setAttribute('aria-label', 'Foto profil');
    const fig = document.createElement('figure');
    const cincin = document.createElement('span');
    cincin.className = 'ig-cincin ig-cincin--besar';
    const img = document.createElement('img');
    img.alt = '';
    img.width = 480;
    img.height = 480;
    cincin.append(img);
    const cap = document.createElement('figcaption');
    const tutup = document.createElement('button');
    tutup.type = 'button';
    tutup.className = 'ig-lihat__tutup';
    tutup.textContent = 'Tutup';
    tutup.addEventListener('click', () => lihat!.close());
    fig.append(cincin, cap, tutup);
    lihat.append(fig);
    // klik di luar gambar menutup
    lihat.addEventListener('click', (e) => {
      if (e.target === lihat) lihat!.close();
    });
    document.body.append(lihat);
  }
  const img = lihat.querySelector('img')!;
  img.src = src;
  img.alt = `Foto profil ${nama}`;
  lihat.querySelector('figcaption')!.textContent = nama;
  lihat.showModal();
}

export function buatAvatar(k: DataAvatar, kelas = '') {
  const src = k.src ?? (k.foto && k.id ? `/api/foto/${k.id}` : '');
  if (src) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ig-av ig-cincin ${kelas}`.trim();
    b.setAttribute('aria-label', `Lihat foto profil ${k.nama}`);
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.width = 480;
    img.height = 480;
    img.loading = 'lazy';
    img.decoding = 'async';
    // foto gagal dimuat (mis. disembunyikan) → kembali ke inisial
    img.addEventListener('error', () => b.replaceWith(buatAvatar({ ...k, foto: 0, src: '' }, kelas)), { once: true });
    b.append(img);
    b.addEventListener('click', () => bukaFoto(src, k.nama));
    return b;
  }
  const s = document.createElement('span');
  s.className = `ig-av ig-av--inisial ${kelas}`.trim();
  s.style.setProperty('--hue', String(hue(k.nama || '?')));
  s.textContent = [...(k.nama || '?').replace(/^@/, '').trim()][0] ?? '?';
  s.setAttribute('aria-hidden', 'true');
  return s;
}
