/*
  Interaksi situs — satu file kecil, tanpa library kecuali Lenis (hanya diunduh di desktop).

  Isi:
  1. Animasi muncul saat di-scroll                (semua perangkat)
  2. Header sembunyi saat scroll turun, muncul saat naik (semua perangkat)
  3. Tombol CTA lengket di bawah layar            (HP)
  4. Umpan balik sentuh (:active di iOS)          (HP)
  5. Scroll halus Lenis                           (desktop/mouse saja)
  6. Kursor kustom: titik + cincin yang "menempel" ke tombol, label "Geser" di carousel
  7. Tombol magnetik                              (desktop/mouse saja)
  8. Carousel bisa diseret dengan mouse           (desktop/mouse saja)

  Prinsip: gerak berbasis waktu (sama halus di layar 60/120/144 Hz), animasi berhenti saat diam
  (hemat baterai), dan semua dimatikan bila pengguna memilih "kurangi gerakan".
*/

import { siapkanTema } from './tema';
import { dialogAtas } from './nada';

const root = document.documentElement;
root.classList.add('js');

const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pakaiMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Peredam berbasis waktu: bergerak `rate` per detik menuju target, tak tergantung frame rate. */
const redam = (dari: number, ke: number, rate: number, dt: number) =>
  ke + (dari - ke) * Math.exp(-rate * dt);

/* ---------- 1. Animasi muncul ---------- */
function siapkanMuncul() {
  const el = document.querySelectorAll<HTMLElement>('[data-muncul]');
  if (kurangiGerak || !('IntersectionObserver' in window)) {
    el.forEach((e) => e.classList.add('tampak'));
    return;
  }
  const io = new IntersectionObserver(
    (entri) =>
      entri.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('tampak');
          io.unobserve(e.target);
        }
      }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  );
  el.forEach((e) => io.observe(e));
}

/* ---------- 2. Navigasi pindah posisi setelah hero ----------
   Class `nav-tergulir` di <html> → CSS memindahkan navigasi:
   HP = dok bawah, desktop sempit = tetap di atas, desktop lebar = rel kiri. */
function siapkanNavigasi() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const tutupMenu = () =>
    document.querySelectorAll<HTMLDetailsElement>('details.menu[open], details.dok__menu[open]').forEach((d) => (d.open = false));

  const atur = (tergulir: boolean) => {
    if (root.classList.contains('nav-tergulir') === tergulir) return;
    tutupMenu();
    root.classList.toggle('nav-tergulir', tergulir);
  };

  // Ambang: tombol CTA hero keluar dari layar. Halaman tanpa hero: setelah 240 px.
  const hero = document.querySelector('[data-hero]');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => atur(!e.isIntersecting && e.boundingClientRect.top < 0)).observe(hero);
  }

  let jadwal = false;
  const cek = () => {
    jadwal = false;
    header?.classList.toggle('tergulir', scrollY > 8);
    if (!hero) atur(scrollY > 240);
    else atur(hero.getBoundingClientRect().bottom < 0); // juga benar setelah browser memulihkan posisi scroll
  };
  addEventListener(
    'scroll',
    () => {
      if (!jadwal) {
        jadwal = true;
        requestAnimationFrame(cek);
      }
    },
    { passive: true },
  );
  cek();

  // Menu menutup sendiri setelah tautan dipilih, atau saat mengetuk di luar
  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t.closest('.mpanel a')) tutupMenu();
    else if (!t.closest('details.menu, details.dok__menu')) tutupMenu();
  });
  addEventListener('keydown', (e) => e.key === 'Escape' && tutupMenu());
}

/* ---------- 3. Penanda bagian yang sedang dibaca ---------- */
function siapkanPenanda() {
  if (!('IntersectionObserver' in window)) return;
  const tautan = document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]');
  const bagian = [...new Set([...tautan].map((a) => a.hash.slice(1)))]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => !!el && el.tagName === 'SECTION');
  if (!bagian.length) return;
  const tandai = (id: string | null) =>
    tautan.forEach((a) => {
      if (a.hash && a.hash.slice(1) === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  const terlihat = new Map<string, boolean>();
  const io = new IntersectionObserver(
    (entri) => {
      entri.forEach((e) => terlihat.set(e.target.id, e.isIntersecting));
      tandai(bagian.find((b) => terlihat.get(b.id))?.id ?? null);
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  bagian.forEach((b) => io.observe(b));
}

/* ---------- 4. Kursor jari (HP / layar sentuh) ----------
   - Karakter maskot muncul tepat di atas jari (tidak tertutup jempol) dan mengikuti jari dengan halus,
     sedikit miring searah gerakan.
   - Jari dilepas: karakter diam di tempat lalu memudar & hilang dalam 0,7 dtk (CSS .lepas).
   - Event sentuh PASIF: tidak pernah menahan atau memperlambat scroll. */
const GAMBAR_KARAKTER = '/img/kursor-isagi.webp'; // Isagi menunjuk (125×144, ujung jari di 34% / 62% tinggi)

function siapkanKursorJari() {
  const TINGGI = 64; // tinggi karakter (px)
  const JARAK = 14; // jarak kaki karakter di atas titik sentuh (px)

  const el = document.createElement('img');
  el.className = 'jari';
  el.src = GAMBAR_KARAKTER;
  el.alt = '';
  el.decoding = 'async';
  el.setAttribute('aria-hidden', 'true');
  document.body.append(el);

  let fx = 0, fy = 0; // posisi jari
  let x = 0, y = 0; // posisi karakter (mengejar jari)
  let miring = 0;
  let aktif = false;
  let raf = 0;
  let lalu = 0;

  const gambar = () => {
    el.style.translate = `${(x - (TINGGI * 0.868) / 2).toFixed(1)}px ${(y - TINGGI - JARAK).toFixed(1)}px`;
    el.style.rotate = `${miring.toFixed(2)}deg`;
  };

  const langkah = (now: number) => {
    const dt = Math.min(0.05, (now - lalu) / 1000);
    lalu = now;
    const px = x;
    x = redam(x, fx, 22, dt);
    y = redam(y, fy, 22, dt);
    // miring searah gerakan horizontal, maks 14°
    const vx = (x - px) / Math.max(dt, 0.001);
    miring = redam(miring, Math.max(-14, Math.min(14, vx / 60)), 10, dt);
    gambar();
    const diam = Math.hypot(x - fx, y - fy) < 0.1 && Math.abs(miring) < 0.05;
    raf = !aktif || diam ? 0 : requestAnimationFrame(langkah);
  };
  const mulai = () => {
    if (!raf) {
      lalu = performance.now();
      raf = requestAnimationFrame(langkah);
    }
  };

  document.addEventListener(
    'touchstart',
    (e) => {
      const t = e.touches[0];
      if (!t || e.touches.length > 1) return;
      fx = x = t.clientX;
      fy = y = t.clientY;
      miring = 0;
      // pop-up (dialog modal) ada di lapisan paling atas → karakter ikut masuk supaya tidak tertutup
      const wadah = dialogAtas() ?? document.body;
      if (el.parentElement !== wadah) wadah.append(el);
      gambar();
      aktif = true;
      // mulai ulang setiap ketukan (tanpa sisa animasi pudar sebelumnya)
      el.classList.remove('lepas', 'tampil');
      el.style.transition = 'none';
      void el.offsetWidth;
      el.style.transition = '';
      el.classList.add('tampil');
    },
    { passive: true },
  );

  document.addEventListener(
    'touchmove',
    (e) => {
      const t = e.touches[0];
      if (!t || !aktif) return;
      fx = t.clientX;
      fy = t.clientY;
      mulai();
    },
    { passive: true },
  );

  const lepas = () => {
    if (!aktif) return;
    aktif = false;
    // diam di tempat terakhir, hanya memudar
    cancelAnimationFrame(raf);
    raf = 0;
    el.classList.remove('tampil');
    el.classList.add('lepas');
  };
  document.addEventListener('touchend', lepas, { passive: true });
  document.addEventListener('touchcancel', lepas, { passive: true });
}

/* ---------- 5. Scroll halus (desktop) ---------- */
async function siapkanLenis() {
  const { default: Lenis } = await import('lenis');
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.1,
    wheelMultiplier: 1,
    anchors: { offset: -90 },
    allowNestedScroll: true,
  });
  // Carousel horizontal tetap bisa digulir dengan touchpad
  document.querySelectorAll('.geser').forEach((g) => g.setAttribute('data-lenis-prevent-wheel', ''));
  (window as any).__lenis = lenis; // dipakai story.ts untuk menghentikan scroll saat story terbuka
  if (document.querySelector('[data-story-dialog][open]')) lenis.stop();
  return lenis;
}

/* ---------- 6 & 7. Kursor kustom + tombol magnetik ---------- */
function siapkanKursor() {
  const SEL_TOMBOL = '.btn, [data-kursor="tempel"]';
  const SEL_TAUTAN = 'a, button, summary, label, [role="button"]';
  const SEL_TEKS = 'input:not([type="range"]), textarea, select, [contenteditable="true"], [data-kursor="sembunyi"]';

  const wadahCincin = document.createElement('div');
  wadahCincin.className = 'kursor';
  wadahCincin.setAttribute('aria-hidden', 'true');
  const cincin = document.createElement('div');
  cincin.className = 'kursor__cincin';
  const label = document.createElement('span');
  label.className = 'kursor__label';
  wadahCincin.append(cincin);

  const wadahTitik = document.createElement('div');
  wadahTitik.className = 'kursor';
  wadahTitik.setAttribute('aria-hidden', 'true');
  const titik = document.createElement('div');
  titik.className = 'kursor__titik';
  wadahTitik.append(titik);

  // DESKTOP: Isagi ADALAH kursornya (cincin & titik bulat disembunyikan lewat CSS).
  // Ujung jari telunjuk Isagi = titik klik; label (mis. "Geser") muncul sebagai pil di samping jarinya.
  const wadahKarakter = document.createElement('div');
  wadahKarakter.className = 'kursor';
  wadahKarakter.setAttribute('aria-hidden', 'true');
  const karakter = document.createElement('img');
  karakter.className = 'kursor__karakter';
  karakter.src = GAMBAR_KARAKTER;
  karakter.alt = '';
  karakter.decoding = 'async';
  wadahKarakter.append(karakter, label);

  document.body.append(wadahCincin, wadahKarakter, wadahTitik);
  root.classList.add('kursor-aktif');

  // Dialog modal (story, lightbox, foto profil, atur foto) tampil di "top layer" di atas segalanya,
  // jadi kursor harus ikut pindah ke dalam dialog yang terbuka supaya tidak tertutup.
  const pindahKursor = () => {
    const wadah = dialogAtas() ?? document.body;
    if (wadahCincin.parentElement !== wadah) wadah.append(wadahCincin, wadahKarakter, wadahTitik);
  };
  new MutationObserver(pindahKursor).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });

  // Posisi mouse (m), posisi cincin (c), ukuran cincin (w,h,r)
  let mx = -100,
    my = -100,
    cx = -100,
    cy = -100,
    cw = 36,
    ch = 36,
    cr = 18,
    sx = 1, // regangan karena kecepatan
    sudut = 0,
    kx = -100, // posisi karakter
    ky = -100,
    kMiring = 0;
  let terlihat = false;
  let target: Element | null = null;
  let tombol: HTMLElement | null = null;
  let labelTeks = '';

  // Status magnet per tombol
  const magnet = new Map<HTMLElement, { x: number; y: number; tx: number; ty: number }>();

  const tentukanTarget = (el: Element | null) => {
    target = el;
    const t = el?.closest(SEL_TEKS);
    const b = !t ? (el?.closest<HTMLElement>(SEL_TOMBOL) ?? null) : null;
    const a = !t && !b ? el?.closest(SEL_TAUTAN) : null;
    const l = !t ? el?.closest<HTMLElement>('[data-kursor-label]') : null;

    if (tombol && tombol !== b) {
      const s = magnet.get(tombol);
      if (s) {
        s.tx = 0;
        s.ty = 0;
      }
    }
    tombol = b;
    if (b && !magnet.has(b)) magnet.set(b, { x: 0, y: 0, tx: 0, ty: 0 });

    labelTeks = l && !b ? (l.dataset.kursorLabel ?? '') : '';
    label.textContent = labelTeks;

    cincin.classList.toggle('di-tombol', !!b);
    cincin.classList.toggle('di-tautan', !!a && !labelTeks);
    cincin.classList.toggle('berlabel', !!labelTeks);
    titik.classList.toggle('sembunyi', !!t || !!b || !!labelTeks);
    wadahCincin.style.opacity = t ? '0' : '';
    wadahKarakter.classList.toggle('di-tautan', !!a || !!b);
    wadahKarakter.classList.toggle('berlabel', !!labelTeks);
    wadahKarakter.style.opacity = t ? '0' : '';
    mulai();
  };

  let rafId = 0;
  let waktuLalu = 0;
  const mulai = () => {
    if (!rafId) {
      waktuLalu = performance.now();
      rafId = requestAnimationFrame(langkah);
    }
  };

  const langkah = (now: number) => {
    const dt = Math.min(0.05, (now - waktuLalu) / 1000);
    waktuLalu = now;

    // Target ukuran & posisi cincin
    let tx = mx,
      ty = my,
      tw = 36,
      th = 36,
      tr = 18;
    if (tombol) {
      const r = tombol.getBoundingClientRect();
      const s = magnet.get(tombol)!;
      const pad = 6;
      tw = r.width + pad * 2;
      th = r.height + pad * 2;
      tr = Math.min(th / 2, parseFloat(getComputedStyle(tombol).borderTopLeftRadius) + pad);
      tx = r.left + r.width / 2 + s.x;
      ty = r.top + r.height / 2 + s.y;
      // magnet: tombol mendekat ke mouse, maks 6px
      s.tx = Math.max(-6, Math.min(6, (mx - (r.left + r.width / 2)) * 0.18));
      s.ty = Math.max(-5, Math.min(5, (my - (r.top + r.height / 2)) * 0.18));
    } else if (labelTeks) {
      tw = th = 78;
      tr = 39;
    } else if (cincin.classList.contains('di-tautan')) {
      tw = th = 46;
      tr = 23;
    }

    const lx = cx,
      ly = cy;
    const cepat = tombol ? 26 : 18;
    cx = redam(cx, tx, cepat, dt);
    cy = redam(cy, ty, cepat, dt);
    cw = redam(cw, tw, 16, dt);
    ch = redam(ch, th, 16, dt);
    cr = redam(cr, tr, 16, dt);

    // Regangan halus searah gerak (hanya saat bebas)
    const vx = (cx - lx) / Math.max(dt, 0.001),
      vy = (cy - ly) / Math.max(dt, 0.001);
    const v = Math.hypot(vx, vy);
    const targetRegang = tombol || labelTeks ? 1 : 1 + Math.min(v / 4000, 0.22);
    sx = redam(sx, targetRegang, 14, dt);
    if (v > 60 && !tombol) sudut = Math.atan2(vy, vx);

    cincin.style.width = `${cw}px`;
    cincin.style.height = `${ch}px`;
    cincin.style.borderRadius = `${cr}px`;
    cincin.style.transform =
      `translate3d(${cx - cw / 2}px, ${cy - ch / 2}px, 0)` +
      (tombol ? '' : ` rotate(${sudut}rad) scale(${sx}, ${2 - sx})`);
    titik.style.transform = `translate3d(${mx}px, ${my}px, 0)`;

    // Karakter: mengejar mouse sedikit tertinggal, miring searah gerak (maks 12°)
    const lkx = kx;
    kx = redam(kx, mx, 38, dt); // menempel ketat ke mouse: jari Isagi = titik klik
    ky = redam(ky, my, 38, dt);
    kMiring = redam(kMiring, Math.max(-12, Math.min(12, (kx - lkx) / Math.max(dt, 0.001) / 70)), 10, dt);
    wadahKarakter.style.transform = `translate3d(${kx.toFixed(1)}px, ${ky.toFixed(1)}px, 0)`;
    karakter.style.rotate = `${kMiring.toFixed(2)}deg`;

    // Magnet tombol
    let magnetBergerak = false;
    magnet.forEach((s, el) => {
      s.x = redam(s.x, s.tx, 12, dt);
      s.y = redam(s.y, s.ty, 12, dt);
      const diam = Math.abs(s.x - s.tx) < 0.05 && Math.abs(s.y - s.ty) < 0.05;
      if (diam && s.tx === 0 && s.ty === 0) {
        el.style.translate = '';
        magnet.delete(el);
      } else {
        el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
        if (!diam) magnetBergerak = true;
      }
    });

    // Berhenti bila semua sudah diam (hemat baterai)
    const selesai =
      Math.abs(cx - tx) < 0.1 &&
      Math.abs(cy - ty) < 0.1 &&
      Math.abs(cw - tw) < 0.1 &&
      Math.abs(ch - th) < 0.1 &&
      Math.abs(sx - targetRegang) < 0.002 &&
      Math.hypot(kx - mx, ky - my) < 0.1 &&
      Math.abs(kMiring) < 0.05 &&
      !magnetBergerak;
    rafId = selesai && !tombol ? 0 : requestAnimationFrame(langkah);
  };

  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!terlihat) {
        terlihat = true;
        cx = kx = mx;
        cy = ky = my;
        wadahCincin.classList.add('tampil');
        wadahKarakter.classList.add('tampil');
        wadahTitik.classList.add('tampil');
      }
      const el = e.target instanceof Element ? e.target : null;
      if (el !== target) tentukanTarget(el);
      mulai();
    },
    { passive: true },
  );

  // Saat halaman di-scroll tanpa menggerakkan mouse, perbarui elemen di bawah kursor
  addEventListener(
    'scroll',
    () => {
      if (!terlihat) return;
      const el = document.elementFromPoint(mx, my);
      if (el !== target) tentukanTarget(el);
      mulai();
    },
    { passive: true },
  );

  document.addEventListener('pointerleave', () => {
    terlihat = false;
    wadahCincin.classList.remove('tampil');
    wadahKarakter.classList.remove('tampil');
    wadahTitik.classList.remove('tampil');
  });
  addEventListener('blur', () => {
    wadahCincin.classList.remove('tampil');
    wadahKarakter.classList.remove('tampil');
    wadahTitik.classList.remove('tampil');
    terlihat = false;
  });
  addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    cincin.classList.add('ditekan');
    wadahKarakter.classList.add('ditekan');
    titik.style.scale = '0.6';
  });
  addEventListener('pointerup', () => {
    cincin.classList.remove('ditekan');
    wadahKarakter.classList.remove('ditekan');
    titik.style.scale = '';
  });
}

/* ---------- 8. Carousel diseret dengan mouse ---------- */
function siapkanSeret() {
  document.querySelectorAll<HTMLElement>('.geser').forEach((g) => {
    let tekan = false,
      mulaiX = 0,
      mulaiScroll = 0,
      seret = false,
      kecepatan = 0,
      xLalu = 0,
      tLalu = 0,
      inersia = 0;

    g.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      cancelAnimationFrame(inersia);
      tekan = true;
      seret = false;
      mulaiX = xLalu = e.clientX;
      tLalu = performance.now();
      mulaiScroll = g.scrollLeft;
      kecepatan = 0;
    });
    addEventListener('pointermove', (e) => {
      if (!tekan) return;
      const dx = e.clientX - mulaiX;
      if (!seret && Math.abs(dx) > 4) {
        seret = true;
        g.classList.add('diseret');
        g.setPointerCapture?.(e.pointerId);
      }
      if (seret) {
        g.scrollLeft = mulaiScroll - dx;
        const now = performance.now();
        kecepatan = (e.clientX - xLalu) / Math.max(1, now - tLalu);
        xLalu = e.clientX;
        tLalu = now;
      }
    });
    const lepas = () => {
      if (!tekan) return;
      tekan = false;
      if (!seret) return;
      // Inersia kecil lalu biarkan scroll-snap merapikan
      let v = -kecepatan * 16;
      const jalan = () => {
        v *= 0.92;
        g.scrollLeft += v;
        if (Math.abs(v) > 0.5) inersia = requestAnimationFrame(jalan);
        else g.classList.remove('diseret');
      };
      inersia = requestAnimationFrame(jalan);
    };
    addEventListener('pointerup', lepas);
    addEventListener('pointercancel', lepas);
    // Jangan anggap seretan sebagai klik
    g.addEventListener(
      'click',
      (e) => {
        if (seret) {
          e.preventDefault();
          e.stopPropagation();
          seret = false;
        }
      },
      true,
    );
  });
}

/* ---------- 9. Animasi data dengan GSAP + ScrollTrigger (semua perangkat, dimuat setelah halaman tampil) ---------- */
async function siapkanGsap() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);
  const sudahTerlihat = (el: Element) => ScrollTrigger.isInViewport(el, 0.1);

  // Angka skor menghitung naik dari 0
  document.querySelectorAll<HTMLElement>('[data-hitung]').forEach((el) => {
    if (sudahTerlihat(el)) return;
    const akhir = Number(el.dataset.hitung);
    const o = { n: 0 };
    el.textContent = '0';
    gsap.to(o, {
      n: akhir,
      duration: 1.4,
      ease: 'power3.out',
      onUpdate: () => (el.textContent = String(Math.round(o.n))),
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  // Batang grafik tumbuh dari kiri, berurutan
  document.querySelectorAll<HTMLElement>('.grafik').forEach((g) => {
    if (sudahTerlihat(g)) return;
    gsap.from(g.querySelectorAll('[data-bar]'), {
      scaleX: 0,
      duration: 1.1,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: g, start: 'top 90%', once: true },
    });
  });

  // Cincin skor menggambar dirinya
  document.querySelectorAll<SVGCircleElement>('[data-busur]').forEach((c) => {
    if (sudahTerlihat(c)) return;
    const penuh = c.getAttribute('stroke-dasharray')!;
    const kel = penuh.split(' ')[1];
    gsap.fromTo(
      c,
      { attr: { 'stroke-dasharray': `0 ${kel}` } },
      {
        attr: { 'stroke-dasharray': penuh },
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: c, start: 'top 92%', once: true },
      },
    );
  });

  const mm = gsap.matchMedia();
  // Desktop: kedalaman halus saat menggulir
  mm.add('(min-width: 900px)', () => {
    const etalase = document.querySelector('.etalase');
    if (etalase) {
      gsap.fromTo(
        etalase,
        { rotateX: 10, scale: 0.94, transformPerspective: 1400, transformOrigin: '50% 0%' },
        {
          rotateX: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: etalase, start: 'top 95%', end: 'top 35%', scrub: 0.6 },
        },
      );
    }
  });
  // Semua ukuran: cahaya latar bergeser pelan (parallax)
  document.querySelectorAll('.hero__aura, .penutup__aura').forEach((aura) => {
    gsap.to(aura, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: { trigger: aura.parentElement!, start: 'top top', end: 'bottom top', scrub: true },
    });
  });
}

/* ---------- 10. Sorotan cahaya di kartu mengikuti mouse ---------- */
function siapkanSorotKartu() {
  document.querySelectorAll<HTMLElement>('[data-sorot-kartu]').forEach((k) => {
    k.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = k.getBoundingClientRect();
        k.style.setProperty('--mx', `${e.clientX - r.left}px`);
        k.style.setProperty('--my', `${e.clientY - r.top}px`);
      },
      { passive: true },
    );
  });
}

/* ---------- 11. Indikator posisi carousel ---------- */
function siapkanJejak() {
  document.querySelectorAll<HTMLElement>('.geser').forEach((g) => {
    const jejak = g.parentElement?.querySelector<HTMLElement>('[data-jejak]');
    if (!jejak) return;
    let jadwal = false;
    const atur = () => {
      jadwal = false;
      const v = (g.scrollLeft + g.clientWidth) / g.scrollWidth;
      jejak.style.setProperty('--jejak', Math.min(1, v).toFixed(3));
    };
    g.addEventListener(
      'scroll',
      () => {
        if (!jadwal) {
          jadwal = true;
          requestAnimationFrame(atur);
        }
      },
      { passive: true },
    );
    atur();
  });
}

/* ---------- 12. Grid bantu (hanya saat pengembangan): Shift+G ---------- */
function siapkanGridBantu() {
  let el: HTMLElement | null = null;
  addEventListener('keydown', (e) => {
    if (!e.shiftKey || e.key.toLowerCase() !== 'g') return;
    if (el) {
      el.remove();
      el = null;
      return;
    }
    el = document.createElement('div');
    el.className = 'grid-bantu';
    el.innerHTML = `<div class="container">${'<span></span>'.repeat(12)}</div>`;
    const n = Number(getComputedStyle(root).getPropertyValue('--kolom')) || 12;
    el.querySelectorAll('span').forEach((s, i) => i >= n && s.remove());
    document.body.append(el);
  });
}

/* ---------- Jalankan ---------- */
siapkanTema();
siapkanJejak();
if (import.meta.env.DEV) siapkanGridBantu();
siapkanMuncul();
siapkanNavigasi();
siapkanPenanda();

if (!pakaiMouse) {
  // iOS hanya menjalankan :active bila ada pendengar touchstart
  document.addEventListener('touchstart', () => {}, { passive: true });
  if (!kurangiGerak && 'ontouchstart' in window) siapkanKursorJari();
}

if (!kurangiGerak) {
  // GSAP diunduh setelah halaman selesai tampil, supaya tidak memperlambat tampilan awal
  const muat = () => siapkanGsap().catch(() => {});
  if (document.readyState === 'complete') setTimeout(muat, 200);
  else addEventListener('load', () => setTimeout(muat, 200), { once: true });
}

if (pakaiMouse && !kurangiGerak) {
  siapkanKursor();
  siapkanSorotKartu();
  siapkanSeret();
  siapkanLenis().catch(() => {
    /* tanpa Lenis tetap jalan dengan scroll biasa */
  });
} else if (pakaiMouse) {
  siapkanSeret();
}
