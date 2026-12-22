/*
  RESEP KODE: potongan animasi yang boleh disalin pengunjung.
  `kode` dipakai dua kali: ditampilkan untuk disalin DAN dijalankan sebagai contoh hidup, jadi contohnya pasti jujur.
  Aturan: HTML + CSS saja (tanpa <script>, dilarang CSP), nama class berawalan unik, hormati prefers-reduced-motion.
*/
export type Resep = { id: string; nama: string; ket: string; prompt: string; kode: string };

const kata = ['Web', 'yang', 'rapi', 'dan', 'cepat.'];
const ubin = Array.from({ length: 9 }, () => '    <i></i>').join('\n');

export const resep: Resep[] = [
  {
    id: 'judul-kata',
    nama: 'Judul muncul per kata',
    ket: 'Tiap kata naik dari buram ke jelas. Cocok untuk judul paling atas.',
    prompt: 'Buat judul hero yang muncul per kata: tiap kata naik 16px dari buram ke jelas, berurutan dengan jeda 80ms. Pakai CSS saja, animasikan transform, opacity, dan filter, dan matikan geraknya kalau pengunjung memilih kurangi gerak.',
    kode: `<h2 class="judul-kata">
${kata.map((k, i) => `  <span style="--i:${i}">${k}</span>`).join('\n')}
</h2>

<style>
.judul-kata {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.04em;
}
.judul-kata span {
  display: inline-block;
  animation: judul-kata 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--i) * 80ms);
}
@keyframes judul-kata {
  from { opacity: 0; transform: translateY(16px); filter: blur(12px); }
}
@media (prefers-reduced-motion: reduce) {
  .judul-kata span { animation: none; }
}
</style>`,
  },
  {
    id: 'tembok-karya',
    nama: 'Tembok karya 3D',
    ket: 'Deretan karya yang miring lalu tegak. Ganti kotaknya dengan gambarmu.',
    prompt: 'Buat tembok 3x3 berisi tangkapan layar karya. Awalnya miring 3D dan kecil, lalu tegak dan membesar dengan halus. Animasikan transform saja supaya ringan di HP, dan tampilkan diam kalau pengunjung memilih kurangi gerak.',
    kode: `<div class="tembok">
  <div class="tembok__isi">
${ubin}
  </div>
</div>

<style>
.tembok {
  height: 100%;
  min-height: 200px;
  display: grid;
  place-items: center;
  overflow: hidden;
  perspective: 800px;
}
.tembok__isi {
  width: 90%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  animation: tembok 4s ease-in-out infinite alternate;
}
.tembok i {
  aspect-ratio: 16 / 10;
  border-radius: 8px;
  background: currentColor;
  opacity: 0.16;
}
.tembok i:nth-child(3n + 2) { opacity: 0.32; }
@keyframes tembok {
  from { transform: rotateX(38deg) rotateZ(-12deg) scale(0.8); }
}
@media (prefers-reduced-motion: reduce) {
  .tembok__isi { animation: none; }
}
</style>`,
  },
  {
    id: 'cincin-teks',
    nama: 'Cincin teks berputar',
    ket: 'Satu lingkaran tulisan yang berputar pelan mengelilingi angka.',
    prompt: 'Buat satu lingkaran teks yang berputar pelan dengan angka diam di tengah. Pakai SVG textPath dan CSS, satu putaran 24 detik, satu warna, dan berhenti kalau pengunjung memilih kurangi gerak.',
    kode: `<svg class="cincin-teks" viewBox="0 0 200 200" role="img" aria-label="Lihat karya">
  <defs>
    <path id="cincin-jalur" d="M100 20a80 80 0 1 1-.01 0" />
  </defs>
  <g>
    <text><textPath href="#cincin-jalur">LIHAT KARYA · LIHAT KARYA ·</textPath></text>
  </g>
  <text class="cincin-teks__angka" x="100" y="114">04</text>
</svg>

<style>
.cincin-teks { width: 180px; fill: currentColor; }
.cincin-teks g {
  transform-origin: 100px 100px;
  animation: cincin-teks 24s linear infinite;
}
.cincin-teks g text { font: 500 13px ui-monospace, monospace; letter-spacing: 10px; }
.cincin-teks__angka { font: 600 42px system-ui, sans-serif; text-anchor: middle; }
@keyframes cincin-teks { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .cincin-teks g { animation: none; }
}
</style>`,
  },
];
