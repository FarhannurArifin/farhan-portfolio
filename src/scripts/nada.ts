/*
  NADA MENGIKUTI LATAR
  Header, rel kiri, dok bawah, dan kursor melayang di atas bagian yang warnanya berbeda-beda
  (pembuka & hero selalu gelap, Karya/Ulasan terbalik, sisanya ikut tema). Skrip ini membaca
  warna latar tepat di bawah elemen itu lalu memasang class .nada-gelap / .nada-terang
  (token warna di tokens.css) supaya tulisan, ikon, dan kursor selalu kontras.
*/
const MELAYANG = '[data-header], [data-rel], [data-dok], [data-beranda-melayang], .kursor, .jari, [data-maskot-nav]';
let cache = new WeakMap<Element, 'gelap' | 'terang'>();

function terangkah(warna: string): boolean | null {
  const m = warna.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = '1'] = m[1].split(/[\s,/]+/).filter(Boolean);
  if (Number(a) < 0.5) return null;
  const lin = (v: string) => {
    const c = Number(v) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b) > 0.35;
}

function nadaElemen(el: Element | null): 'gelap' | 'terang' {
  const jalur: Element[] = [];
  let hasil: 'gelap' | 'terang' | null = null;
  for (let e = el; e; e = e.parentElement) {
    const simpan = cache.get(e);
    if (simpan) {
      hasil = simpan;
      break;
    }
    jalur.push(e);
    const t = terangkah(getComputedStyle(e).backgroundColor);
    if (t !== null) {
      hasil = t ? 'terang' : 'gelap';
      break;
    }
  }
  if (!hasil) hasil = document.documentElement.dataset.tema === 'terang' ? 'terang' : 'gelap';
  jalur.forEach((e) => cache.set(e, hasil!));
  return hasil;
}

/** Dialog modal yang sedang terbuka paling atas (story, lightbox, foto profil, atur foto). */
export function dialogAtas(): HTMLDialogElement | null {
  const semua = [...document.querySelectorAll<HTMLDialogElement>('dialog[open]')].filter((d) => {
    try {
      return d.matches(':modal');
    } catch {
      return true;
    }
  });
  return semua.at(-1) ?? null;
}

export function nadaDi(x: number, y: number): 'gelap' | 'terang' {
  const el = document.elementsFromPoint(x, y).find((e) => !e.closest(MELAYANG)) ?? null;
  const modal = dialogAtas();
  if (modal) {
    // Di dalam dialog: cari latar padat sampai batas dialog; kalau transparan, pakai warna ::backdrop.
    if (el && modal.contains(el)) {
      for (let e: Element | null = el; e; e = e === modal ? null : e.parentElement) {
        const t = terangkah(getComputedStyle(e).backgroundColor);
        if (t !== null) return t ? 'terang' : 'gelap';
      }
    }
    const m = getComputedStyle(modal, '::backdrop').backgroundColor.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const [r, g, b, a = '1'] = m[1].split(/[\s,/]+/).filter(Boolean);
      if (Number(a) >= 0.3) return terangkah(`rgb(${r} ${g} ${b})`) ? 'terang' : 'gelap';
    }
  }
  return nadaElemen(el);
}

export function pasangNada(el: Element, nada: 'gelap' | 'terang') {
  el.classList.toggle('nada-gelap', nada === 'gelap');
  el.classList.toggle('nada-terang', nada === 'terang');
}

/* --- Header, rel, dok: diperiksa saat scroll / ganti ukuran / ganti tema --- */
function perbarui() {
  const sasaran: [string, string][] = [
    ['[data-header]', '.header__bar'],
    ['[data-rel]', '[data-rel]'],
    ['[data-dok]', '.dok__bar'],
    ['[data-beranda-melayang]', '[data-beranda-melayang]'],
  ];
  for (const [wadahSel, ukurSel] of sasaran) {
    const wadah = document.querySelector(wadahSel);
    const ukur = document.querySelector(ukurSel);
    if (!wadah || !ukur) continue;
    const r = ukur.getBoundingClientRect();
    // Tetap dihitung walau sedang tersembunyi di luar layar (koordinat dijepit ke tepi layar),
    // supaya warnanya sudah benar saat muncul kembali.
    if (r.width < 1) continue;
    const x = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2));
    const y = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
    pasangNada(wadah, nadaDi(x, y));
  }
}

// Dibatasi ~8x per detik (cukup untuk pergantian bagian) supaya tidak membebani scroll.
let tunda = 0;
let terakhirJalan = 0;
const jadwal = () => {
  if (tunda) return;
  const tunggu = Math.max(0, 120 - (performance.now() - terakhirJalan));
  tunda = window.setTimeout(() => {
    tunda = 0;
    terakhirJalan = performance.now();
    requestAnimationFrame(perbarui);
  }, tunggu);
};
addEventListener('scroll', jadwal, { passive: true });
addEventListener('resize', jadwal);
new MutationObserver(() => {
  cache = new WeakMap();
  // tunggu transisi tema selesai menggambar
  setTimeout(jadwal, 60);
  setTimeout(jadwal, 700);
}).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
// Navigasi berpindah/muncul lewat class (nav-tergulir, tergulir) → cek ulang setelah transisinya
const ulang = () => {
  jadwal();
  setTimeout(jadwal, 700);
};
const punya = (kelas: string | null, k: string) => (kelas ?? '').split(/\s+/).includes(k);
new MutationObserver((m) => {
  if (m.some((r) => punya(r.oldValue, 'nav-tergulir') !== punya((r.target as Element).className, 'nav-tergulir'))) ulang();
}).observe(document.documentElement, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
// abaikan perubahan class nada-* buatan skrip ini sendiri
const tanpaNada = (kelas: string | null) => (kelas ?? '').replace(/\bnada-\w+\b/g, '').trim().replace(/\s+/g, ' ');
document.querySelectorAll('[data-header], [data-rel], [data-dok]').forEach((el) =>
  new MutationObserver((m) => {
    if (m.some((r) => tanpaNada(r.oldValue) !== tanpaNada((r.target as Element).className))) ulang();
  }).observe(el, { attributes: true, attributeFilter: ['class'], attributeOldValue: true }),
);
perbarui();
addEventListener('load', jadwal);

/* --- Kursor (mouse): warnanya ikut latar di bawah ujung kursor --- */
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let px = -1;
  let py = -1;
  let rafK = 0;
  let terakhir: 'gelap' | 'terang' | null = null;
  const cekKursor = () => {
    rafK = 0;
    if (px < 0) return;
    const n = nadaDi(px, py);
    if (n === terakhir) return;
    terakhir = n;
    document.querySelectorAll('.kursor').forEach((k) => pasangNada(k, n));
  };
  const minta = () => {
    if (!rafK) rafK = requestAnimationFrame(cekKursor);
  };
  addEventListener(
    'pointermove',
    (e) => {
      px = e.clientX;
      py = e.clientY;
      minta();
    },
    { passive: true },
  );
  let tundaK = 0;
  addEventListener(
    'scroll',
    () => {
      if (tundaK) return;
      tundaK = window.setTimeout(() => {
        tundaK = 0;
        terakhir = null;
        minta();
      }, 120);
    },
    { passive: true },
  );
  new MutationObserver(() => { terakhir = null; setTimeout(minta, 60); }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-tema'],
  });
}
