/*
  Journey: LORONG FOTO 3D.
  Kamera "berjalan" maju sesuai scroll. Foto ke-i berada di kedalaman AWAL - i·JARAK,
  jadi saat discroll foto pertama mendekat lebih dulu, lalu foto berikutnya menyusul dari belakang.
  Hanya transform + opacity (murah untuk GPU). Dihitung saat scroll/resize saja (RAF berhenti saat diam).
  prefers-reduced-motion → tidak dijalankan; foto tampil sebagai baris biasa.
*/
const lorong = document.querySelector<HTMLElement>('[data-lorong]');
const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (lorong && !kurangiGerak) {
  const item = [...lorong.querySelectorAll<HTMLElement>('[data-lorong-item]')];
  const akhir = lorong.querySelector<HTMLElement>('[data-lorong-akhir]')!;
  const elTahun = lorong.querySelector<HTMLElement>('[data-lorong-tahun]')!;
  const elNo = lorong.querySelector<HTMLElement>('[data-lorong-no]')!;
  const elJalur = lorong.querySelector<HTMLElement>('[data-lorong-jalur]')!;
  const tahun = item.map((li) => li.querySelector('b')?.textContent ?? '');

  // Posisi tetap tiap foto (pecahan lebar/tinggi panggung) + kemiringan, berselang-seling kiri-kanan
  const PX = [-0.2, 0.21, -0.06, 0.25, -0.25, 0.08, -0.16, 0.22, -0.23, 0.13, -0.1, 0.02, -0.19, 0.17];
  const PY = [-0.08, 0.1, -0.16, -0.04, 0.12, 0.08, -0.12, 0.12, -0.05, -0.14, 0.1, -0.02, 0.06, -0.1];
  const ROT = [-5, 4, -3, 6, -4, 3, -6, 4, -3, 5, -4, 2, -3, 4];

  const AWAL = -1500; // kedalaman foto pertama saat mulai
  const JARAK = 430; // jarak kedalaman antarfoto
  const LEWAT = 450; // foto terakhir berhenti di sini (sudah lewat kamera)
  const TEMPUH = (item.length - 1) * JARAK - AWAL + LEWAT;
  const BAGIAN_FOTO = 0.88; // sisa scroll untuk penutup

  lorong.classList.add('lorong--3d');

  const batas = (v: number) => Math.min(1, Math.max(0, v));
  let raf = 0;
  let noLama = -1;

  const gambar = () => {
    raf = 0;
    const r = lorong.getBoundingClientRect();
    const p = batas(-r.top / Math.max(1, r.height - innerHeight));
    const kamera = batas(p / BAGIAN_FOTO) * TEMPUH;
    const lebar = innerWidth;
    const tinggi = innerHeight;
    let aktif = -1;
    let aktifJarak = Infinity;

    item.forEach((li, i) => {
      const z = AWAL - i * JARAK + kamera;
      const masuk = batas((z - AWAL) / 600);
      const keluar = batas(1 - (z - 120) / 280);
      const o = Math.min(masuk, keluar);
      if (o <= 0.001) {
        if (li.style.opacity !== '0') li.style.opacity = '0';
        li.classList.remove('dekat');
        return;
      }
      const x = PX[i % PX.length] * lebar;
      const y = PY[i % PY.length] * tinggi;
      li.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotate(${ROT[i % ROT.length]}deg)`;
      li.style.opacity = o.toFixed(3);
      li.classList.toggle('dekat', z > -550 && z < 140);
      const d = Math.abs(z + 150);
      if (z < 160 && d < aktifJarak) {
        aktifJarak = d;
        aktif = i;
      }
    });

    const oAkhir = batas((p - BAGIAN_FOTO - 0.01) / 0.08);
    akhir.style.opacity = oAkhir.toFixed(3);
    akhir.style.transform = `translateY(${((1 - oAkhir) * 24).toFixed(1)}px)`;
    akhir.classList.toggle('ada', oAkhir > 0.5);

    if (aktif < 0) aktif = p > 0.5 ? item.length - 1 : 0;
    if (aktif !== noLama) {
      noLama = aktif;
      elNo.textContent = String(aktif + 1).padStart(2, '0');
      elTahun.textContent = tahun[aktif];
    }
    elJalur.style.transform = `scaleX(${p.toFixed(4)})`;
  };

  const minta = () => {
    if (!raf) raf = requestAnimationFrame(gambar);
  };
  addEventListener('scroll', minta, { passive: true });
  addEventListener('resize', minta);
  gambar();
}
