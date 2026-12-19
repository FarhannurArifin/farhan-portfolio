/*
  TRANSISI SCROLL (terinspirasi Villainy & The Content Architecture — gerakannya, bukan isinya).
  Semua digerakkan oleh posisi scroll (scrub), hanya transform/opacity/clip-path supaya ringan.
  0. Pembuka berlapis: latar mundur, badan maju, judul naik pelan di belakang badan.
  1. Hero pergi: nama monumen mengecil & meredup.
  2. Mockup proyek masuk dengan sapuan diagonal (clip-path) + putaran kecil yang mendarat.
  3. Teks gema raksasa di belakang mockup bergeser ke kiri/kanan.
  4. Tepi blok piksel bagian ulasan larut / terbentuk.
  5. Cincin teks di cakram ulasan berputar mengikuti scroll.
  GSAP dimuat setelah halaman tampil (bersama chunk yang sama dengan interaksi.ts).
  prefers-reduced-motion → tidak ada yang dijalankan; tampilan diam tetap utuh.
*/
const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function siapkan() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);

  // 0. Pembuka berlapis: latar sedikit mendekat, badan lebih dekat lagi (kedalaman), judul DIAM di tempat (tidak disentuh GSAP: GSAP mengubah translate CSS-nya sehingga judul bergeser), lalu meredup
  const pembuka = document.querySelector<HTMLElement>('[data-pembuka]');
  if (pembuka) {
    const l = (n: string) => pembuka.querySelector<HTMLElement>(`[data-lapis="${n}"]`);
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: pembuka, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
    });
    // latar sudah TANPA badan (bekasnya diisi pemandangan), jadi selisih skala tidak memunculkan bayangan ganda
    tl.to(l('latar'), { scale: 1.05, duration: 1 }, 0)
      .to(l('orang'), { scale: 1.12, duration: 1 }, 0)
      .to(l('redup'), { opacity: 0.6, duration: 0.3 }, 0.7);
    // kartu kaca: makin "dekat" (kedalaman besar) makin cepat naik → parallax berlapis
    pembuka.querySelectorAll<HTMLElement>('[data-kedalaman]').forEach((k) => {
      const d = Number(k.dataset.kedalaman) || 0.5;
      tl.to(k, { y: () => -innerHeight * 0.55 * d, duration: 1 }, 0);
    });
    tl.to(pembuka.querySelectorAll('[data-kedalaman]'), { opacity: 0, duration: 0.25 }, 0.72);
  }

  // 0b. Bola kaca di hero: tiap bola bergeser beda kecepatan saat hero lewat
  document.querySelectorAll<HTMLElement>('[data-bola]').forEach((b) => {
    const d = Number(b.dataset.bola) || 0.5;
    gsap.to(b, {
      y: () => -innerHeight * 0.45 * d,
      ease: 'none',
      scrollTrigger: { trigger: b.closest('section')!, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
    });
  });

  // 1. Hero pergi: nama monumen mengecil & meredup saat bagian berikutnya datang
  const namaHero = document.querySelector<HTMLElement>('.hero__monumen');
  if (namaHero)
    gsap.to(namaHero, {
      scale: 0.86,
      opacity: 0.35,
      transformOrigin: '0% 0%',
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.4 },
    });

  // 1b. Zoom ke Karya: masuk ke batang huruf P, lalu lingkaran mekar dari titik itu menutup layar
  const zoom = document.querySelector<HTMLElement>('[data-zoom]');
  const kata = zoom?.querySelector<HTMLElement>('[data-zoom-kata]');
  const titik = zoom?.querySelector<HTMLElement>('[data-zoom-titik]');
  const bulat = zoom?.querySelector<HTMLElement>('[data-zoom-bulat]');
  if (zoom && kata && titik && bulat) {
    // titik tengah batang kiri huruf P (diukur: batang Anton ≈ 8–44% lebar huruf), relatif ke kotak kata
    const tx = () => titik.offsetLeft + titik.offsetWidth * 0.26;
    const ty = () => titik.offsetTop + titik.offsetHeight * 0.62;
    const tempatkanBulat = () => {
      bulat.style.left = `${kata.offsetLeft + tx()}px`;
      bulat.style.top = `${kata.offsetTop + ty()}px`;
    };
    tempatkanBulat();
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: zoom,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        invalidateOnRefresh: true,
        onRefresh: tempatkanBulat,
      },
    });
    tl.fromTo(kata, { rotation: -6, scale: 1, transformOrigin: () => `${tx()}px ${ty()}px`, force3D: false }, { rotation: 0, duration: 0.3 }, 0)
      .to(kata, { scale: 14, ease: 'power2.in', duration: 0.75, force3D: false }, 0.1)
      .fromTo(bulat, { scale: 0 }, { scale: 13, ease: 'power2.in', duration: 0.36, force3D: true }, 0.62);
  }

  // 2. Sapuan diagonal mockup (batas poligon melewati 100% supaya HP yang menonjol tidak terpotong)
  document.querySelectorAll<HTMLElement>('[data-sapu]').forEach((el, i) => {
    const kiri = i % 2 === 1;
    gsap.fromTo(
      el,
      {
        clipPath: kiri ? 'polygon(-25% 18%, 125% 52%, 125% 125%, -25% 125%)' : 'polygon(-25% 52%, 125% 18%, 125% 125%, -25% 125%)',
        rotate: kiri ? 3 : -3,
        scale: 0.9,
      },
      {
        clipPath: 'polygon(-25% -25%, 125% -25%, 125% 125%, -25% 125%)',
        rotate: 0,
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 45%', scrub: 0.5 },
      },
    );
  });

  // 3. Teks gema bergeser
  document.querySelectorAll<HTMLElement>('[data-gema]').forEach((el) => {
    const arah = Number(el.dataset.gema) || 1;
    gsap.fromTo(
      el,
      { xPercent: -50 + 8 * arah },
      {
        xPercent: -50 - 8 * arah,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });

  // 4. Tepi blok piksel
  document.querySelectorAll<HTMLElement>('[data-piksel]').forEach((band) => {
    const bagian = band.parentElement!;
    const kotak = band.querySelectorAll('i');
    if (band.dataset.piksel === 'atas') {
      // semua kotak mulai terlihat → hilang acak saat bagian naik
      gsap.set(kotak, { opacity: 1 });
      gsap.to(kotak, {
        opacity: 0,
        ease: 'none',
        stagger: { each: 0.02, from: 'random' },
        scrollTrigger: { trigger: bagian, start: 'top 95%', end: 'top 25%', scrub: true },
      });
    } else {
      gsap.set(kotak, { opacity: 0 });
      gsap.to(kotak, {
        opacity: 1,
        ease: 'none',
        stagger: { each: 0.02, from: 'random' },
        scrollTrigger: { trigger: bagian, start: 'bottom 85%', end: 'bottom 15%', scrub: true },
      });
    }
  });

  // 5. Cincin teks berputar
  document.querySelectorAll<SVGGElement>('[data-cincin]').forEach((g, i) => {
    const arah = Number(g.dataset.cincin) || 1;
    gsap.to(g, {
      rotate: arah * (140 - i * 25),
      svgOrigin: '200 200',
      ease: 'none',
      scrollTrigger: { trigger: g.closest('section')!, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    });
  });
}

if (!kurangiGerak) {
  const muat = () => siapkan().catch(() => {});
  if (document.readyState === 'complete') setTimeout(muat, 250);
  else addEventListener('load', () => setTimeout(muat, 250), { once: true });
}
