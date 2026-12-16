/*
  Galeri foto: filter kategori + lightbox.
  - [data-galeri] berisi tautan [data-foto] (href = file foto besar). Tanpa JS tautan tetap membuka foto.
  - Satu <dialog data-lightbox> per halaman (Lightbox.astro), dipakai bergantian oleh semua galeri.
*/
const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');

// --- Filter kategori ---
document.querySelectorAll<HTMLElement>('[data-galeri]').forEach((g) => {
  const chips = [...g.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  chips.forEach((c) =>
    c.addEventListener('click', () => {
      const f = c.dataset.filter!;
      chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
      g.querySelectorAll<HTMLElement>('.galeri__item').forEach((it) => {
        it.hidden = f !== '*' && it.dataset.kategori !== f;
      });
    }),
  );
});

if (dialog) {
  const img = dialog.querySelector<HTMLImageElement>('[data-lb-img]')!;
  const el = (k: string) => dialog.querySelector<HTMLElement>(`[data-lb-${k}]`)!;
  const gerakHalus = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let daftar: HTMLAnchorElement[] = [];
  let i = 0;
  let pemicu: HTMLElement | null = null;

  const isi = (arah = 0) => {
    const a = daftar[i];
    const pasang = () => {
      img.src = a.href;
      img.alt = a.dataset.alt ?? '';
      img.width = Number(a.dataset.w);
      img.height = Number(a.dataset.h);
      el('judul').textContent = a.dataset.judul ?? '';
      el('info').textContent = a.dataset.info ?? '';
      el('kredit').textContent = a.dataset.kredit ?? '';
      el('hitung').textContent = `${String(i + 1).padStart(2, '0')} / ${String(daftar.length).padStart(2, '0')}`;
      dialog.classList.remove('ganti', 'fokus');
      void dialog.offsetWidth;
      dialog.classList.add('fokus');
      // muat foto tetangga lebih dulu supaya pindah terasa instan
      [daftar[(i + 1) % daftar.length], daftar[(i - 1 + daftar.length) % daftar.length]].forEach((n) => {
        if (n) new Image().src = n.href;
      });
    };
    if (arah && gerakHalus) {
      dialog.style.setProperty('--arah', `${arah * -24}px`);
      dialog.classList.add('ganti');
      setTimeout(pasang, 180);
    } else pasang();
  };

  const geser = (d: number) => {
    if (daftar.length < 2) return;
    i = (i + d + daftar.length) % daftar.length;
    isi(d);
  };

  const tutup = () => {
    dialog.close();
  };
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('lb-buka');
    (window as any).__lenis?.start?.();
    pemicu?.focus({ preventScroll: true });
  });

  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('[data-galeri] a[data-foto]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const g = a.closest('[data-galeri]')!;
    daftar = [...g.querySelectorAll<HTMLAnchorElement>('a[data-foto]')].filter((x) => !x.closest('[hidden]'));
    i = Math.max(0, daftar.indexOf(a));
    pemicu = a;
    isi();
    document.documentElement.classList.add('lb-buka');
    (window as any).__lenis?.stop?.();
    dialog.showModal();
  });

  el('tutup').addEventListener('click', tutup);
  el('maju').addEventListener('click', () => geser(1));
  el('mundur').addEventListener('click', () => geser(-1));
  // klik di area kosong (bukan foto/tombol) menutup
  dialog.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (!t.closest('.lb__img, .lb__btn, .lb__cap')) tutup();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') geser(1);
    else if (e.key === 'ArrowLeft') geser(-1);
  });

  // Geser di HP
  let x0 = 0, y0 = 0, aktif = false;
  dialog.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    x0 = t.clientX; y0 = t.clientY; aktif = true;
  }, { passive: true });
  dialog.addEventListener('touchend', (e) => {
    if (!aktif) return;
    aktif = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - x0, dy = t.clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) geser(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) tutup();
  }, { passive: true });
}
