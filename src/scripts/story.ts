/*
  Penampil story hobi (komponen: src/components/Story.astro).

  - Buka: klik tautan [data-story="slug"] (tanpa JS tautan tetap ke /hobi/slug), atau URL #story-slug.
  - Bar progres berjalan lewat animasi CSS; selesai → slide berikutnya. Jeda = animasi di-pause.
  - Ketuk kanan/kiri, tahan untuk jeda, geser bawah untuk tutup, geser kiri/kanan untuk pindah hobi.
  - Keyboard: ← →, Spasi (jeda), Esc (tutup). Story yang sudah dilihat ditandai di perangkat ini.
*/

const dialog = document.querySelector<HTMLDialogElement>('[data-story-dialog]');
if (dialog) siapkan(dialog);

function siapkan(dialog: HTMLDialogElement) {
  const KUNCI = 'farhan-story-dilihat';
  const panggung = dialog.querySelector<HTMLElement>('.story__panggung')!;
  const semua = [...dialog.querySelectorAll<HTMLElement>('[data-story-hobi]')];
  const urutan = semua.map((h) => h.dataset.storyHobi!);
  const root = document.documentElement;

  let hi = 0; // indeks hobi
  let si = 0; // indeks slide
  let pemicu: HTMLElement | null = null;

  const dilihat = new Set<string>();
  try {
    (JSON.parse(localStorage.getItem(KUNCI) || '[]') as string[]).forEach((s) => dilihat.add(s));
  } catch {
    /* abaikan */
  }
  const tandaiDilihat = () =>
    document.querySelectorAll<HTMLElement>('[data-story]').forEach((a) => {
      a.classList.toggle('dilihat', dilihat.has(a.dataset.story!));
    });
  tandaiDilihat();

  const hobiEl = () => semua[hi];
  const slides = () => [...hobiEl().querySelectorAll<HTMLElement>('.story__slide')];
  const segmen = () => [...hobiEl().querySelectorAll<HTMLElement>('.story__seg')];

  function tampil() {
    semua.forEach((h, i) => (h.hidden = i !== hi));
    // foto di hobi yang sedang dibuka dimuat semua sekarang, supaya slide berikutnya tidak berkedip
    hobiEl().querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((im) => (im.loading = 'eager'));
    slides().forEach((s, i) => (s.hidden = i !== si));
    dialog.querySelectorAll('.story__seg.jalan').forEach((g) => g.classList.remove('jalan'));
    segmen().forEach((g, i) => g.classList.toggle('lewat', i < si));
    // mulai ulang animasi bar slide aktif
    const aktif = segmen()[si];
    if (aktif) {
      void aktif.offsetWidth;
      aktif.classList.add('jalan');
    }
    const slug = urutan[hi];
    if (!dilihat.has(slug)) {
      dilihat.add(slug);
      try {
        localStorage.setItem(KUNCI, JSON.stringify([...dilihat]));
      } catch {
        /* abaikan */
      }
      tandaiDilihat();
    }
  }

  function buka(slug: string, dari?: HTMLElement | null) {
    const i = urutan.indexOf(slug);
    if (i < 0) return;
    hi = i;
    si = 0;
    pemicu = dari ?? null;
    dialog.classList.remove('menutup', 'jeda');
    if (!dialog.open) {
      dialog.showModal();
      // fokus ke dialog itu sendiri (bukan tombol pertama) → tidak ada garis kotak fokus saat dibuka
      dialog.focus({ preventScroll: true });
    }
    root.classList.add('story-buka');
    (window as any).__lenis?.stop();
    tampil();
  }

  function tutup() {
    if (!dialog.open || dialog.classList.contains('menutup')) return;
    dialog.classList.add('menutup');
    const selesai = () => {
      dialog.classList.remove('menutup');
      panggung.style.removeProperty('--tarik');
      panggung.style.removeProperty('--skala');
      panggung.style.removeProperty('--radius-tarik');
      dialog.close();
      root.classList.remove('story-buka');
      (window as any).__lenis?.start();
      dialog.querySelectorAll('.story__seg.jalan').forEach((g) => g.classList.remove('jalan'));
      pemicu?.focus({ preventScroll: true });
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) selesai();
    else setTimeout(selesai, 280);
  }

  function maju() {
    if (si < slides().length - 1) si++;
    else if (hi < semua.length - 1) {
      hi++;
      si = 0;
    } else return tutup();
    dialog.classList.remove('jeda');
    tampil();
  }
  function mundur() {
    if (si > 0) si--;
    else if (hi > 0) {
      hi--;
      si = slides().length - 1;
    } else si = 0;
    dialog.classList.remove('jeda');
    tampil();
  }
  function pindahHobi(arah: 1 | -1) {
    const baru = hi + arah;
    if (baru < 0 || baru >= semua.length) return tutup();
    hi = baru;
    si = 0;
    tampil();
  }
  const setJeda = (v: boolean) => dialog.classList.toggle('jeda', v);

  // Bar selesai → lanjut
  dialog.addEventListener('animationend', (e) => {
    if (e.animationName === 'story-isi' && (e.target as Element).parentElement?.classList.contains('jalan')) maju();
  });

  // Tautan pembuka
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-story]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    buka(a.dataset.story!, a);
  });

  // Tombol
  dialog.querySelectorAll('[data-story-tutup]').forEach((b) => b.addEventListener('click', tutup));
  dialog.querySelectorAll('[data-story-jeda]').forEach((b) =>
    b.addEventListener('click', () => setJeda(!dialog.classList.contains('jeda'))),
  );

  // Esc: pakai animasi tutup kita sendiri
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    tutup();
  });
  // Klik di luar panggung (latar gelap, desktop) → tutup
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) tutup();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') maju();
    else if (e.key === 'ArrowLeft') mundur();
    else if (e.key === ' ' && !(e.target as Element).closest('button, a')) {
      e.preventDefault();
      setJeda(!dialog.classList.contains('jeda'));
    } else return;
  });

  // Sentuh / mouse: tahan = jeda, geser bawah = tutup, geser samping = pindah hobi, ketuk = maju/mundur
  let x0 = 0, y0 = 0, t0 = 0, tekan = false, tahan = 0, ditahan = false, arah: '' | 'v' | 'h' = '';
  panggung.addEventListener('pointerdown', (e) => {
    if ((e.target as Element).closest('.story__btn, .story__lengkap')) return;
    tekan = true;
    ditahan = false;
    arah = '';
    x0 = e.clientX;
    y0 = e.clientY;
    t0 = performance.now();
    clearTimeout(tahan);
    tahan = window.setTimeout(() => {
      ditahan = true;
      setJeda(true);
    }, 220);
  });
  addEventListener('pointermove', (e) => {
    if (!tekan) return;
    const dx = e.clientX - x0;
    const dy = e.clientY - y0;
    if (!arah && Math.hypot(dx, dy) > 10) {
      arah = Math.abs(dy) > Math.abs(dx) ? 'v' : 'h';
      clearTimeout(tahan);
      setJeda(true);
    }
    if (arah === 'v' && dy > 0) {
      panggung.style.setProperty('--tarik', `${dy}px`);
      panggung.style.setProperty('--skala', String(Math.max(0.85, 1 - dy / 1500)));
      panggung.style.setProperty('--radius-tarik', '25px');
    }
  });
  const lepas = (e: PointerEvent) => {
    if (!tekan) return;
    tekan = false;
    clearTimeout(tahan);
    const dx = e.clientX - x0;
    const dy = e.clientY - y0;
    const cepat = performance.now() - t0 < 300;
    if (arah === 'v') {
      if (dy > 110 || (cepat && dy > 50)) return tutup();
      panggung.style.removeProperty('--tarik');
      panggung.style.removeProperty('--skala');
      panggung.style.removeProperty('--radius-tarik');
      setJeda(false);
    } else if (arah === 'h') {
      if (Math.abs(dx) > 60) pindahHobi(dx < 0 ? 1 : -1);
      else setJeda(false);
    } else if (ditahan) {
      setJeda(false);
    }
    // ketukan biasa ditangani tombol zona (click)
    if (arah || ditahan) {
      abaikanKlik = true;
      setTimeout(() => (abaikanKlik = false), 400);
    }
  };
  let abaikanKlik = false;
  addEventListener('pointerup', lepas);
  addEventListener('pointercancel', lepas);

  dialog.querySelector('[data-story-maju]')?.addEventListener('click', () => {
    if (abaikanKlik) return void (abaikanKlik = false);
    maju();
  });
  dialog.querySelector('[data-story-mundur]')?.addEventListener('click', () => {
    if (abaikanKlik) return void (abaikanKlik = false);
    mundur();
  });

  // Tab disembunyikan → jeda otomatis
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && dialog.open) setJeda(true);
  });

  // Buka langsung dari URL: /#story-fotografi atau tombol "Putar story" di halaman hobi
  const dariHash = () => {
    const m = location.hash.match(/^#story-(.+)$/);
    if (m) buka(decodeURIComponent(m[1]));
  };
  dariHash();
  addEventListener('hashchange', dariHash);
}
