/*
  Education: sekolah yang paling dekat dengan tengah layar diberi kelas .aktif (nomor menyala),
  yang lain sedikit redup. Dihitung saat scroll saja. Gerak dikurangi → semua tetap terang.
*/
const edu = document.querySelector<HTMLElement>('[data-edu]');
if (edu && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const item = [...edu.querySelectorAll<HTMLElement>('[data-edu-item]')];
  edu.classList.add('edu--hidup');
  let raf = 0;
  let lama = -1;
  const hitung = () => {
    raf = 0;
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
    if (pilih !== lama) {
      item[lama]?.classList.remove('aktif');
      item[pilih].classList.add('aktif');
      lama = pilih;
    }
  };
  const minta = () => {
    if (!raf) raf = requestAnimationFrame(hitung);
  };
  addEventListener('scroll', minta, { passive: true });
  addEventListener('resize', minta);
  hitung();
}
