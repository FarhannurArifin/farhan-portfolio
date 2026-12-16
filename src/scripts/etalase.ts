/*
  Etalase hobi (komponen: src/components/beranda/Hobi.astro).
  Satu HP di tengah, kata raksasa di belakang, warna latar ikut berganti, busur penanda waktu.
  Putar otomatis hanya saat terlihat & tidak sedang disentuh/di-hover; berhenti total bila prefers-reduced-motion.
  Geser (swipe/seret), panah, titik, keyboard. Tap HP → story (ditangani story.ts lewat [data-story]).
*/
const akar = document.querySelector<HTMLElement>('[data-etalase]');

if (akar) {
  const $ = <T extends Element = HTMLElement>(s: string) => akar.querySelector<T>(s)!;
  const layar = [...akar.querySelectorAll<HTMLElement>('[data-et-layar]')];
  const info = [...akar.querySelectorAll<HTMLElement>('[data-et-info]')];
  const titik = [...akar.querySelectorAll<HTMLAnchorElement>('[data-et-titik]')];
  const hp = $<HTMLAnchorElement>('[data-et-hp]');
  const wadah = $('.et-hp-wadah');
  const kata = $('[data-et-kata]');
  const ke = $('[data-et-ke]');
  const cta = $<HTMLAnchorElement>('[data-et-cta]');
  const maju = $<SVGCircleElement>('[data-et-maju]');
  const LAMA = Number(akar.dataset.lama) || 5000;
  const KELILING = 2 * Math.PI * 282;
  const hemat = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const n = layar.length;

  let aktif = 0;
  let raf = 0;
  let mulai = 0;
  let dasar = 0;
  let terlihat = false;
  let jeda = false;

  const muat = (i: number) => {
    layar[(i + n) % n].querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((im) => (im.loading = 'eager'));
  };

  function pergi(i: number, arah = 1) {
    i = (i + n) % n;
    if (i === aktif) return;
    const lama = layar[aktif];
    const baru = layar[i];
    muat(i);
    muat(i + 1);
    baru.classList.remove('keluar', 'kiri', 'kanan');
    baru.classList.add('aktif', arah > 0 ? 'dari-kanan' : 'dari-kiri');
    void baru.offsetWidth;
    baru.classList.remove('dari-kanan', 'dari-kiri');
    lama.classList.remove('aktif');
    lama.classList.add('keluar', arah > 0 ? 'kiri' : 'kanan');
    setTimeout(() => {
      if (!lama.classList.contains('aktif')) lama.classList.remove('keluar', 'kiri', 'kanan');
    }, 900);

    const d = baru.dataset;
    kata.style.setProperty('--len', String(d.kata!.length));
    kata.innerHTML = [...d.kata!].map((c, j) => `<i style="--j:${j}">${c}</i>`).join('');
    const wadahKata = kata.parentElement!;
    wadahKata.classList.remove('ganti');
    void wadahKata.offsetWidth;
    wadahKata.classList.add('ganti');

    akar.style.setProperty('--warna', d.warna!);
    ke.textContent = String(i + 1).padStart(2, '0');
    info.forEach((el, j) => {
      el.hidden = j !== i;
      el.classList.toggle('ganti', j === i);
    });
    titik.forEach((t, j) => t.setAttribute('aria-selected', String(j === i)));
    // tautan HP & tombol menuju story hobi yang sedang tampil
    for (const a of [hp, cta]) {
      a.dataset.story = d.slug!;
      a.href = `/hobi/${d.slug}`;
    }
    $('[data-et-hp-label]').textContent = `Tonton story ${info[i].querySelector('h3')?.textContent ?? ''}`;
    aktif = i;
  }

  // ---------- putar otomatis + busur ----------
  maju.style.strokeDasharray = String(KELILING);
  const busur = (p: number) => (maju.style.strokeDashoffset = String(KELILING * (1 - p)));
  function bingkai(t: number) {
    const p = Math.min(1, dasar + (t - mulai) / LAMA);
    busur(p);
    if (p >= 1) {
      pergi(aktif + 1, 1);
      dasar = 0;
      mulai = t;
    }
    raf = requestAnimationFrame(bingkai);
  }
  function putar() {
    if (raf || jeda || !terlihat || hemat) return;
    mulai = performance.now();
    raf = requestAnimationFrame(bingkai);
  }
  function henti() {
    if (!raf) return;
    cancelAnimationFrame(raf);
    raf = 0;
    dasar = Math.min(0.95, dasar + (performance.now() - mulai) / LAMA);
  }
  function ulang() {
    henti();
    dasar = 0;
    busur(0);
    putar();
  }

  new IntersectionObserver(
    ([e]) => {
      terlihat = e.isIntersecting;
      if (terlihat) putar();
      else henti();
    },
    { threshold: 0.3 },
  ).observe(akar);
  new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        muat(0);
        muat(1);
      }
    },
    { rootMargin: '600px' },
  ).observe(akar);

  // jeda saat kursor di atas HP / kontrol, atau fokus keyboard di dalam etalase
  const tahan = (v: boolean) => () => {
    jeda = v;
    if (v) henti();
    else putar();
  };
  wadah.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && tahan(true)());
  wadah.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && tahan(false)());
  akar.addEventListener('focusin', tahan(true));
  akar.addEventListener('focusout', (e) => {
    if (!akar.contains(e.relatedTarget as Node)) tahan(false)();
  });
  // story dibuka → berhenti; kembali jalan saat story ditutup
  document.addEventListener('visibilitychange', () => (document.hidden ? henti() : putar()));
  new MutationObserver(() => (document.documentElement.classList.contains('story-buka') ? henti() : putar())).observe(
    document.documentElement,
    { attributes: true, attributeFilter: ['class'] },
  );

  // ---------- tombol, titik, keyboard ----------
  akar.querySelectorAll<HTMLButtonElement>('[data-arah]').forEach((b) =>
    b.addEventListener('click', () => {
      const a = Number(b.dataset.arah);
      pergi(aktif + a, a);
      ulang();
    }),
  );
  titik.forEach((t, j) =>
    t.addEventListener('click', (e) => {
      e.preventDefault();
      pergi(j, j > aktif ? 1 : -1);
      ulang();
    }),
  );
  akar.addEventListener('keydown', (e) => {
    if ((e.target as Element).closest('input, textarea')) return;
    if (e.key === 'ArrowRight') {
      pergi(aktif + 1, 1);
      ulang();
    } else if (e.key === 'ArrowLeft') {
      pergi(aktif - 1, -1);
      ulang();
    }
  });

  // ---------- geser + miring 3D mengikuti jari/kursor ----------
  let x0 = 0;
  let y0 = 0;
  let menarik = false;
  let geserJauh = false;
  const miring = (x: number, y: number) => {
    if (hemat) return;
    const r = wadah.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, (x - (r.left + r.width / 2)) / r.width));
    const ny = Math.max(-1, Math.min(1, (y - (r.top + r.height / 2)) / r.height));
    hp.style.setProperty('--ry', `${nx * 14}deg`);
    hp.style.setProperty('--rx', `${-ny * 10}deg`);
    hp.style.setProperty('--kilap', `${50 + nx * 40}%`);
  };
  const lurus = () => {
    hp.style.setProperty('--ry', '0deg');
    hp.style.setProperty('--rx', '0deg');
    hp.style.setProperty('--kilap', '50%');
  };
  wadah.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' && !menarik) miring(e.clientX, e.clientY);
  });
  wadah.addEventListener('pointerleave', lurus);
  wadah.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return; // sentuhan ditangani touch events di bawah
    menarik = true;
    geserJauh = false;
    x0 = e.clientX;
    y0 = e.clientY;
  });
  wadah.addEventListener('pointermove', (e) => {
    if (!menarik) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 8) geserJauh = true;
    if (geserJauh && !hemat) {
      hp.classList.add('ditarik');
      hp.style.setProperty('--ry', `${Math.max(-1, Math.min(1, dx / 160)) * 18}deg`);
    }
  });
  const lepas = (e: PointerEvent) => {
    if (!menarik) return;
    menarik = false;
    hp.classList.remove('ditarik');
    const dx = e.clientX - x0;
    const dy = e.clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      pergi(aktif + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      ulang();
    }
    lurus();
  };
  wadah.addEventListener('pointerup', lepas);
  wadah.addEventListener('pointercancel', (e) => {
    // di HP, scroll vertikal membatalkan pointer: anggap selesai tanpa geser
    menarik = false;
    hp.classList.remove('ditarik');
    lurus();
    void e;
  });
  // HP: touch events pasif untuk swipe horizontal (pointer bisa di-cancel oleh browser)
  let tx = 0;
  let ty = 0;
  wadah.addEventListener('touchstart', (e) => ((tx = e.touches[0].clientX), (ty = e.touches[0].clientY)), { passive: true });
  wadah.addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - tx;
      const dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        geserJauh = true;
        pergi(aktif + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
        ulang();
      }
    },
    { passive: true },
  );
  // setelah menyeret, jangan buka story
  hp.addEventListener(
    'click',
    (e) => {
      if (geserJauh) {
        e.preventDefault();
        e.stopImmediatePropagation();
        geserJauh = false;
      }
    },
    true,
  );
}
