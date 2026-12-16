/*
  Ganti tema gelap/terang lewat tali lampu (src/components/TaliTema.astro).

  - Tarik bandul ke bawah ≥ 26 px lalu lepas → tema berganti. Tarikan pendek → hanya memantul.
  - Ketuk/klik tanpa menarik → tema berganti juga (penting untuk HP).
  - Keyboard: Enter/Spasi (event click dengan detail 0).
  - Pantulan tali: simulasi pegas berbasis waktu (sama halus di 60/120 Hz).
  - Perpindahan warna: lingkaran cahaya melebar dari bandul (View Transitions API);
    browser lama langsung berganti tanpa efek.
*/

type Tema = 'gelap' | 'terang';
const KUNCI = 'farhan-tema';
const root = document.documentElement;
const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;

const temaSekarang = (): Tema => (root.dataset.tema === 'terang' ? 'terang' : 'gelap');

function sinkronTombol() {
  const terang = temaSekarang() === 'terang';
  document.querySelectorAll('[data-tali]').forEach((t) => t.setAttribute('aria-pressed', String(terang)));
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = terang ? '#efe9e5' : '#0d0b0c';
}

function terapkan(tema: Tema) {
  if (tema === 'terang') root.dataset.tema = 'terang';
  else delete root.dataset.tema;
  try {
    localStorage.setItem(KUNCI, tema);
  } catch {
    /* mode privat: tema tetap berganti, hanya tidak diingat */
  }
  sinkronTombol();
}

function ganti(x: number, y: number) {
  const baru: Tema = temaSekarang() === 'gelap' ? 'terang' : 'gelap';
  navigator.vibrate?.(8); // getar halus di HP Android
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };
  if (!doc.startViewTransition || kurangiGerak) {
    terapkan(baru);
    return;
  }
  const vt = doc.startViewTransition(() => terapkan(baru));
  vt.ready
    .then(() => {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => {});
}

export function siapkanTema() {
  sinkronTombol();
  document.querySelectorAll<HTMLElement>('[data-tali]').forEach(siapkanSatu);
}

function siapkanSatu(tali: HTMLElement) {
  const bandul = tali.querySelector<HTMLElement>('.tali__bandul')!;

  const MAKS = 56; // tarikan maksimum (px)
  const AMBANG = 26; // tarikan minimum untuk mengganti tema
  let tarik = 0;
  let kecepatan = 0;
  let mulaiY = 0;
  let pegang = false;
  let geser = 0;
  let raf = 0;
  let abaikanKlik = false;

  const set = (v: number) => tali.style.setProperty('--tarik', `${v.toFixed(2)}px`);

  // Pegas teredam: kembali ke 0 dengan sedikit pantulan
  const pegas = () => {
    cancelAnimationFrame(raf);
    if (kurangiGerak) {
      tarik = 0;
      set(0);
      return;
    }
    let lalu = performance.now();
    const langkah = (now: number) => {
      const dt = Math.min(0.032, (now - lalu) / 1000);
      lalu = now;
      const k = 420; // kekakuan
      const c = 13; // redaman
      kecepatan += (-k * tarik - c * kecepatan) * dt;
      tarik += kecepatan * dt;
      set(tarik);
      if (Math.abs(tarik) > 0.05 || Math.abs(kecepatan) > 0.5) raf = requestAnimationFrame(langkah);
      else set((tarik = 0));
    };
    raf = requestAnimationFrame(langkah);
  };

  tali.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    cancelAnimationFrame(raf);
    pegang = true;
    geser = 0;
    mulaiY = e.clientY - tarik;
    tali.setPointerCapture(e.pointerId);
    tali.classList.add('ditarik');
  });

  tali.addEventListener('pointermove', (e) => {
    if (!pegang) return;
    const dy = e.clientY - mulaiY;
    geser = Math.max(geser, Math.abs(dy));
    // makin jauh makin berat (seperti karet)
    tarik = dy <= 0 ? dy * 0.15 : MAKS * (1 - Math.exp(-dy / MAKS));
    set(tarik);
  });

  const lepas = (e: PointerEvent) => {
    if (!pegang) return;
    pegang = false;
    tali.classList.remove('ditarik');
    abaikanKlik = true; // klik yang menyusul pointerup sudah ditangani di sini
    setTimeout(() => (abaikanKlik = false), 450);
    const r = bandul.getBoundingClientRect();
    if (tarik >= AMBANG || geser < 6) {
      kecepatan = -tarik * 9; // hentakan balik
      ganti(r.left + r.width / 2, r.top + r.height / 2);
    } else {
      kecepatan = 0;
    }
    pegas();
    if (e.type === 'pointercancel') abaikanKlik = false;
  };
  tali.addEventListener('pointerup', lepas);
  tali.addEventListener('pointercancel', lepas);

  tali.addEventListener('click', (e) => {
    if (abaikanKlik) {
      abaikanKlik = false;
      return;
    }
    // keyboard / pembaca layar
    const r = bandul.getBoundingClientRect();
    ganti(r.left + r.width / 2, r.top + r.height / 2);
    kecepatan = 260;
    pegas();
    e.preventDefault();
  });
}
