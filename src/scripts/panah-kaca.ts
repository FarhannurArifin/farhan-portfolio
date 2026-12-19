/*
  PANAH KACA + PETIR — kursor berbentuk panah biasa, tapi dari kaca 3D (glassmorphism):
    1. bayangan  : siluet panah gelap yang diburamkan, sedikit di bawah-kanan → terasa melayang
    2. kaca      : panah dipotong clip-path, isi putih transparan bergradasi + backdrop-filter blur
    3. garis     : tepi gelap tipis + tepi putih + kilau di sisi kiri → terbaca di tema terang & gelap
    4. petir     : 3 kilat kecil bergerigi yang terus berganti bentuk mengelilingi panah (±12 fps)
  Ujung panah = titik (0,0) elemen → posisikan elemen tepat di titik mouse/jari.
  Petir hanya digambar saat kursor terlihat (mulaiPetir/hentikanPetir), jadi tidak boros baterai.
*/
const PANAH = 'M0 0 L0 22 L6 16.5 L10 25.5 L13.6 24 L9.6 15.2 L17 15.2 Z';
const TITIK = '0px 0px, 0px 22px, 6px 16.5px, 10px 25.5px, 13.6px 24px, 9.6px 15.2px, 17px 15.2px';
const NS = 'http://www.w3.org/2000/svg';

export function buatPanah(kelas: string) {
  const el = document.createElement('div');
  el.className = `panah ${kelas}`;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <svg class="panah__petir" viewBox="-26 -26 70 78" width="70" height="78"><g></g></svg>
    <svg class="panah__bayang" viewBox="0 0 24 30" width="24" height="30"><path d="${PANAH}"/></svg>
    <span class="panah__kaca" style="clip-path: polygon(${TITIK})"></span>
    <svg class="panah__garis" viewBox="0 0 24 30" width="24" height="30">
      <path class="luar" d="${PANAH}"/><path class="dalam" d="${PANAH}"/>
      <path class="kilau" d="M1.6 3.5 L1.6 17.5"/>
    </svg>`;
  const g = el.querySelector('.panah__petir g')!;

  // satu kilat: garis zig-zag melengkung mengelilingi pusat panah, kadang bercabang
  const kilat = () => {
    const cx = 8, cy = 12;
    const r = 15 + Math.random() * 7;
    const a0 = Math.random() * Math.PI * 2;
    const sapu = (0.6 + Math.random() * 0.7) * (Math.random() < 0.5 ? -1 : 1);
    const n = 5 + Math.floor(Math.random() * 3);
    const titik: [number, number][] = [];
    for (let i = 0; i <= n; i++) {
      const a = a0 + (sapu * i) / n;
      const rr = r + (Math.random() - 0.5) * 7;
      titik.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    let d = 'M' + titik.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L');
    if (Math.random() < 0.45) {
      const [bx, by] = titik[2 + Math.floor(Math.random() * (n - 3))];
      const arah = Math.atan2(by - cy, bx - cx) + (Math.random() - 0.5);
      d += ` M${bx.toFixed(1)} ${by.toFixed(1)} L${(bx + Math.cos(arah) * 5).toFixed(1)} ${(by + Math.sin(arah) * 5).toFixed(1)}`;
    }
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    p.style.opacity = (0.55 + Math.random() * 0.45).toFixed(2);
    return p;
  };

  let raf = 0;
  let lalu = 0;
  const putar = (now: number) => {
    if (now - lalu > 80) {
      lalu = now;
      const jumlah = Math.random() < 0.15 ? 1 : Math.random() < 0.6 ? 2 : 3;
      g.replaceChildren(...Array.from({ length: jumlah }, kilat));
    }
    raf = requestAnimationFrame(putar);
  };

  return {
    el,
    mulaiPetir() {
      if (!raf) raf = requestAnimationFrame(putar);
    },
    hentikanPetir() {
      cancelAnimationFrame(raf);
      raf = 0;
      g.replaceChildren();
    },
  };
}
