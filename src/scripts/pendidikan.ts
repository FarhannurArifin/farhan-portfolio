/*
  Education: sekolah yang paling dekat dengan tengah layar diberi kelas .aktif (nomor menyala),
  yang lain sedikit redup. Dihitung saat scroll, DAN mengikuti kursor/sentuhan: sekolah yang
  ditunjuk kursor (atau diketuk / difokus keyboard) langsung menyala. Kursor keluar → kembali ke scroll.
  Gerak dikurangi → semua tetap terang.
*/
const edu = document.querySelector<HTMLElement>('[data-edu]');
if (edu && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const item = [...edu.querySelectorAll<HTMLElement>('[data-edu-item]')];
  edu.classList.add('edu--hidup');
  let raf = 0;
  let lama = -1;
  let ditunjuk = -1; // sekolah di bawah kursor; -1 = ikut scroll
  const nyalakan = (pilih: number) => {
    if (pilih === lama) return;
    item[lama]?.classList.remove('aktif');
    item[pilih].classList.add('aktif');
    lama = pilih;
  };
  item.forEach((li, i) => {
    li.addEventListener('pointerenter', () => { ditunjuk = i; nyalakan(i); });
    li.addEventListener('focusin', () => { ditunjuk = i; nyalakan(i); });
  });
  edu.addEventListener('pointerleave', () => { ditunjuk = -1; minta(); });
  edu.addEventListener('focusout', (e) => {
    if (!edu.contains(e.relatedTarget as Node)) { ditunjuk = -1; minta(); }
  });
  const hitung = () => {
    raf = 0;
    if (ditunjuk >= 0) return;
    const tengah = innerHeight * 0.45;
    let pilih = 0;
    let jarak = Infinity;
    item.forEach((li, i) => {
      const r = li.getBoundingClientRect();
      const d = Math.abs(r.top + 20 - tengah);
      if (d < jarak) {
        jarak = d;
        pilih = i;
      }
    });
    nyalakan(pilih);
  };
  function minta() {
    if (!raf) raf = requestAnimationFrame(hitung);
  }
  addEventListener('scroll', minta, { passive: true });
  addEventListener('resize', minta);
  hitung();
}
