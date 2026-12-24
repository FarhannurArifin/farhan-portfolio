/* Klip di dalam HP: diunduh saat hampir terlihat, dan hanya satu yang berputar sekaligus. */
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
const semua = [...document.querySelectorAll<HTMLElement>('[data-klip]')];
const terlihat = new Map<HTMLElement, number>();

function video(hp: HTMLElement) {
  let v = hp.querySelector('video');
  if (v) return v;
  v = document.createElement('video');
  v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('aria-hidden', 'true'); v.style.opacity = '0';
  v.addEventListener('playing', () => { v!.style.opacity = '1'; hp.querySelector<HTMLElement>('[data-hp-gambar]')!.style.visibility = 'hidden'; tombol(hp).hidden = false; hp.classList.remove('diam'); }, { once: true });
  // Cloudflare Pages tidak melayani potongan berkas (Range), dan Safari iPhone menolak video seperti itu.
  // Maka klipnya diunduh utuh dulu, lalu diputar dari memori. Kalau gagal, gambar diamnya tetap tampil.
  fetch(hp.dataset.klip!).then((r) => (r.ok ? r.blob() : Promise.reject())).then((b) => { v!.src = URL.createObjectURL(b); atur(); }).catch(() => {});
  hp.insertBefore(v, tombol(hp));
  return v;
}
const tombol = (hp: HTMLElement) => hp.querySelector<HTMLButtonElement>('.hp__jeda')!;
function atur() {
  const [kini] = [...terlihat].filter(([hp, n]) => n > 0.45 && !hp.classList.contains('diam')).sort((a, b) => b[1] - a[1]);
  semua.forEach((hp) => {
    if (kini && hp === kini[0]) video(hp).play().catch(() => {});
    else hp.querySelector('video')?.pause();
  });
}
semua.forEach((hp) => {
  if (tenang) { hp.classList.add('diam'); tombol(hp).hidden = false; tombol(hp).setAttribute('aria-label', 'Putar video'); }
  tombol(hp).addEventListener('click', () => {
    const diam = hp.classList.toggle('diam');
    tombol(hp).setAttribute('aria-label', diam ? 'Putar video' : 'Jeda video');
    atur();
  });
});
const pengamat = new IntersectionObserver((e) => { e.forEach((x) => terlihat.set(x.target as HTMLElement, x.intersectionRatio)); atur(); }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
const mulai = () => semua.forEach((hp) => pengamat.observe(hp));
if (document.readyState === 'complete') mulai(); else addEventListener('load', mulai, { once: true });

/* Pilihan warna di halaman detail: latar bagian dan gambar HP ikut berganti */
document.querySelectorAll<HTMLElement>('[data-warna-bagian]').forEach((b) => {
  b.addEventListener('change', (e) => {
    const i = e.target as HTMLInputElement;
    b.style.setProperty('--latar', i.dataset.latar!); if (i.dataset.teks) b.style.setProperty('--teks', i.dataset.teks);
    b.querySelectorAll<HTMLElement>('[data-warna-gambar]').forEach((g) => { g.classList.toggle('kini', g.dataset.warnaGambar === i.value); });
    const n = b.querySelector('[data-warna-nama]'); if (n) n.textContent = i.dataset.nama!;
  });
});
