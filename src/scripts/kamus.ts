/* Kamus Gerak: cari, filter kelompok, tanda "hafal" (localStorage), salin kalimat, dan demo hidup. */
const KUNCI = 'farhan-kamus-hafal';
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const pelan = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- hafal ---------- */
const cek = $$<HTMLInputElement>('[data-km-cek]');
const jumlah = document.querySelector('[data-km-jumlah]');
let hafal = new Set<string>();
try { hafal = new Set(JSON.parse(localStorage.getItem(KUNCI) ?? '[]')); } catch { /* abaikan */ }
const hitung = () => { if (jumlah) jumlah.textContent = String(cek.filter((c) => c.checked).length); };
cek.forEach((c) => {
  c.checked = hafal.has(c.dataset.kmCek!);
  c.addEventListener('change', () => {
    c.checked ? hafal.add(c.dataset.kmCek!) : hafal.delete(c.dataset.kmCek!);
    try { localStorage.setItem(KUNCI, JSON.stringify([...hafal])); } catch { /* mode privat */ }
    hitung();
  });
});
hitung();

/* ---------- cari + filter ---------- */
const item = $$('[data-km-item]');
const bagian = $$('[data-km-bagian]');
const cari = document.querySelector<HTMLInputElement>('[data-km-cari]');
const chip = $$<HTMLButtonElement>('[data-km-kel]');
const kosong = document.querySelector<HTMLElement>('[data-km-kosong]');
let kel = 'semua';
const saring = () => {
  const q = (cari?.value ?? '').trim().toLowerCase();
  let ada = 0;
  item.forEach((el) => {
    const cocokKel = kel === 'semua' || (kel === 'demo' ? el.dataset.demo === '1' : el.dataset.kel === kel);
    const tampil = cocokKel && (!q || el.dataset.cari!.includes(q));
    el.hidden = !tampil;
    if (tampil) ada++;
  });
  bagian.forEach((b) => (b.hidden = !$$('[data-km-item]', b).some((el) => !el.hidden)));
  if (kosong) kosong.hidden = ada > 0;
};
cari?.addEventListener('input', saring);
chip.forEach((b) => b.addEventListener('click', () => {
  kel = b.dataset.kmKel!;
  chip.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  saring();
}));

/* ---------- salin ---------- */
document.addEventListener('click', async (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-km-salin]');
  if (!b) return;
  try {
    await navigator.clipboard.writeText(b.dataset.kmSalin!);
    b.textContent = 'Tersalin';
    setTimeout(() => (b.textContent = 'Salin'), 1500);
  } catch { /* izin ditolak */ }
});

/* ---------- demo ---------- */
const demo = $$('.km__demo');
const jalankan = (d: HTMLElement) => {
  d.classList.remove('main');
  void d.offsetWidth; // ulang animasi CSS
  d.classList.add('main');
  const b = d.querySelector<HTMLElement>('[data-target]');
  if (b) {
    const akhir = Number(b.dataset.target);
    if (pelan) { b.textContent = akhir.toLocaleString('id-ID'); return; }
    const mulai = performance.now();
    const langkah = (t: number) => {
      const p = Math.min(1, (t - mulai) / 1200);
      b.textContent = Math.round(akhir * (1 - (1 - p) ** 3)).toLocaleString('id-ID');
      if (p < 1) requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  }
};
const io = new IntersectionObserver((es) => es.forEach((e) => {
  const d = e.target as HTMLElement;
  d.classList.toggle('terlihat', e.isIntersecting);
  if (e.isIntersecting && !d.dataset.sudah) { d.dataset.sudah = '1'; jalankan(d); }
}), { threshold: 0.4 });
demo.forEach((d) => {
  io.observe(d);
  d.querySelector('[data-ulang]')?.addEventListener('click', () => jalankan(d));
});

const mouse = matchMedia('(hover: hover)').matches;
const posisi = (e: PointerEvent, el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
};

// magnetic
$$('.d-magnet').forEach((b) => {
  const area = b.parentElement!;
  area.addEventListener('pointermove', (e) => {
    const r = b.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    b.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
  });
  area.addEventListener('pointerleave', () => (b.style.transform = ''));
});
// spotlight
$$('.d-spot').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const p = posisi(e, el);
    el.style.setProperty('--x', `${p.x}px`);
    el.style.setProperty('--y', `${p.y}px`);
    el.style.setProperty('--o', '1');
  });
  el.addEventListener('pointerleave', () => el.style.setProperty('--o', '0'));
});
// tilt
$$('.d-tilt').forEach((k) => {
  const area = k.parentElement!;
  area.addEventListener('pointermove', (e) => {
    const p = posisi(e, area);
    const rx = (0.5 - p.y / p.h) * 16;
    const ry = (p.x / p.w - 0.5) * 16;
    k.style.transform = `perspective(500px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  area.addEventListener('pointerleave', () => (k.style.transform = ''));
});
// ripple
$$('.d-ripple').forEach((b) => b.addEventListener('pointerdown', (e) => {
  const p = posisi(e, b);
  const r = document.createElement('span');
  r.className = 'd-riak';
  r.style.left = `${p.x}px`;
  r.style.top = `${p.y}px`;
  b.append(r);
  setTimeout(() => r.remove(), 650);
}));
// toast
$$('.d-toast-btn').forEach((b) => {
  const t = b.nextElementSibling as HTMLElement;
  b.addEventListener('click', () => {
    t.classList.add('tampil');
    setTimeout(() => t.classList.remove('tampil'), 1800);
  });
});
// tabs
$$('.d-tab').forEach((w) => {
  const isi = w.querySelector('[data-tab-isi]')!;
  const tombol = $$<HTMLButtonElement>('button', w);
  tombol.forEach((b) => b.addEventListener('click', () => {
    tombol.forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    isi.textContent = `Isi paket ${b.textContent}`;
  }));
});
// back to top (demo: scroll halus ke atas halaman)
$$<HTMLAnchorElement>('.d-atas').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  scrollTo({ top: 0, behavior: pelan ? 'auto' : 'smooth' });
}));
// dropdown demo: link tidak pindah halaman
$$<HTMLAnchorElement>('.d-drop a').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  a.closest('details')?.removeAttribute('open');
}));
// progres baca + parallax di kotak mini (listener pasif, hanya saat kotak di-scroll)
$$('.d-progres').forEach((box) => {
  const bar = box.querySelector<HTMLElement>('.d-prog-bar span')!;
  box.addEventListener('scroll', () => {
    bar.style.transform = `scaleX(${box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight)})`;
  }, { passive: true });
});
$$('.d-parallax').forEach((box) => {
  const latar = box.querySelector<HTMLElement>('.d-par-latar')!;
  box.addEventListener('scroll', () => {
    latar.style.transform = `translateY(${box.scrollTop * -0.4}px)`;
  }, { passive: true });
});
if (!mouse) $$('.d-hover').forEach((el) => (el.textContent = 'Ketuk (efek ini untuk mouse)'));
