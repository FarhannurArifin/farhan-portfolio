/*
  Tumpukan kartu produk (terinspirasi animated card stack 21st.dev, ditulis ulang tanpa React).
  - Kartu depan bisa diklik seperti biasa; kartu di belakang mengintip di atasnya.
  - "Lihat berikutnya" atau geser ke samping di HP: kartu depan turun & memudar, lalu pindah ke paling belakang.
  - Gerak hanya transform + opacity lewat transisi CSS; tidak ada loop rAF.
  - Kartu di belakang diberi `inert` supaya tidak terjangkau Tab / pembaca layar.
*/
const KELUAR_MS = 380;

document.querySelectorAll<HTMLElement>('[data-tumpuk]').forEach((wadah) => {
  const kartu = Array.from(wadah.querySelectorAll<HTMLElement>('.tum__kartu'));
  const kendali = wadah.querySelector<HTMLElement>('.tum__kendali');
  const tombol = wadah.querySelector<HTMLButtonElement>('[data-tumpuk-berikut]');
  const ke = wadah.querySelector<HTMLElement>('[data-tumpuk-ke]');
  if (kartu.length < 2 || !kendali || !tombol) return;

  const pelan = matchMedia('(prefers-reduced-motion: reduce)');
  let urutan = kartu.map((_, i) => i); // urutan[0] = indeks kartu paling depan
  let sibuk = false;

  const atur = () => {
    urutan.forEach((idx, pos) => {
      const el = kartu[idx];
      el.dataset.pos = String(Math.min(pos, 3));
      el.inert = pos !== 0;
    });
    if (ke) ke.textContent = String(urutan[0] + 1);
  };

  const berikut = () => {
    if (sibuk) return;
    const depan = kartu[urutan[0]];
    const fokusDiDepan = depan.contains(document.activeElement);
    urutan = [...urutan.slice(1), urutan[0]];
    const selesai = () => {
      atur();
      sibuk = false;
      if (fokusDiDepan) kartu[urutan[0]].querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    };
    if (pelan.matches) return selesai();
    sibuk = true;
    depan.dataset.pos = 'keluar';
    depan.inert = true;
    // kartu lain maju dulu, kartu yang keluar menyusul ke belakang
    urutan.slice(0, -1).forEach((idx, pos) => {
      kartu[idx].dataset.pos = String(Math.min(pos, 3));
    });
    setTimeout(selesai, KELUAR_MS);
  };

  wadah.classList.add('tum--aktif');
  kendali.hidden = false;
  atur();
  tombol.addEventListener('click', berikut);

  // Geser ke samping (HP). Pasif: tidak pernah memblokir scroll.
  let x0 = 0;
  let y0 = 0;
  const daftar = wadah.querySelector<HTMLElement>('.tum__daftar')!;
  daftar.addEventListener('touchstart', (e) => {
    x0 = e.touches[0].clientX;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  daftar.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) berikut();
  }, { passive: true });
});
