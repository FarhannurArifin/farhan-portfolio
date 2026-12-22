/*
  Portofolio: tembok karya tegak & membesar mengikuti scroll (scrub), lalu lapisan judul muncul.
  Panggungnya ditahan oleh CSS sticky; GSAP hanya mengubah transform/opacity.
  Reduced motion → tidak dijalankan (tampilan diam tetap utuh).
  Tautan lama /portofolio#perjalanan|pendidikan|hobi|tentang diteruskan ke /tentang.
*/
const PINDAH = ['perjalanan', 'pendidikan', 'hobi', 'tentang', 'galeri'];
const hash = location.hash.slice(1);
if ((PINDAH.includes(hash) || hash.startsWith('story-')) && !document.getElementById(hash)) location.replace(`/tentang#${hash}`);

const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hk = document.querySelector<HTMLElement>('[data-hk]');
const tembok = hk?.querySelector<HTMLElement>('[data-hk-tembok]');
const lapis = hk?.querySelector<HTMLElement>('[data-hk-lapis]');

async function siapkan() {
  if (!hk || !tembok || !lapis) return;
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);
  const isi = lapis.querySelector('.container');
  gsap.set(tembok, { x: 0, y: 0, xPercent: -50, yPercent: -50, rotateX: 28, rotateZ: -8, scale: 0.62 });
  gsap.set(lapis, { opacity: 0 });
  gsap.set(isi, { y: 24 });
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: hk.querySelector('.hk__lintasan'), start: 'top top', end: 'bottom bottom', scrub: 0.5 },
  });
  tl.to(tembok, { rotateX: 0, rotateZ: 0, scale: 1.05, duration: 0.7 }, 0)
    .to(tembok, { opacity: 0.35, duration: 0.25 }, 0.6) // tembok meredup supaya judul di atasnya jelas
    .to(lapis, { opacity: 1, duration: 0.25 }, 0.6)
    .to(isi, { y: 0, duration: 0.25 }, 0.6);
}

if (!kurangiGerak && hk) {
  // GSAP dimuat setelah halaman tampil supaya tidak menghambat tampilan pertama
  if (document.readyState === 'complete') siapkan();
  else addEventListener('load', () => siapkan(), { once: true });
}

/* ---------- Resep kode: salin + contoh hanya bergerak saat terlihat ---------- */
const status = document.querySelector<HTMLElement>('[data-salin-status]');
document.querySelectorAll<HTMLButtonElement>('[data-salin]').forEach((b) => {
  const asli = b.textContent;
  let balik = 0;
  b.addEventListener('click', async () => {
    let pesan = 'Tersalin';
    try {
      await navigator.clipboard.writeText(b.dataset.salin!);
    } catch {
      pesan = 'Gagal, buka kode';
    }
    b.textContent = pesan;
    if (status) status.textContent = pesan;
    clearTimeout(balik);
    balik = window.setTimeout(() => {
      b.textContent = asli;
      if (status) status.textContent = '';
    }, 1600);
  });
});
const amatiContoh = new IntersectionObserver((entri) => entri.forEach((e) => e.target.classList.toggle('jalan', e.isIntersecting)), { threshold: 0.5 });
document.querySelectorAll('[data-kd-contoh]').forEach((c) => amatiContoh.observe(c));
