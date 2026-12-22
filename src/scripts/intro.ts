/*
  Intro pembuka halaman (depan & portofolio). data-intro dipasang tema.js sebelum halaman tampil.
  Ketuk, gulir, atau tekan tombol apa pun = intro langsung dilewati.
*/
const akar = document.documentElement;
const jenis = akar.dataset.intro;
const tirai = document.querySelector<HTMLElement>('[data-intro-tirai]');
const selesai = () => {
  delete akar.dataset.intro;
  akar.dataset.introSudah = '';
  tirai?.remove();
};

async function lompat() {
  const isagi = tirai!.querySelector<HTMLElement>('[data-ib-isagi]')!;
  const sapa = tirai!.querySelector<HTMLElement>('[data-ib-sapa]')!;
  const tujuan = document.querySelector<HTMLElement>('.lk__isagi');
  await Promise.all([...isagi.getAnimations({ subtree: true }), ...sapa.getAnimations()].map((a) => a.finished));
  await new Promise((r) => setTimeout(r, 350));
  if (!tirai!.isConnected || !tujuan) return selesai();
  const a = isagi.getBoundingClientRect();
  const b = tujuan.getBoundingClientRect();
  const x = b.left + b.width / 2 - (a.left + a.width / 2);
  const y = b.top + b.height / 2 - (a.top + a.height / 2);
  const s = tujuan.offsetWidth / isagi.offsetWidth;
  sapa.animate({ transform: 'scale(0)' }, { duration: 160, easing: 'ease-in', fill: 'forwards' });
  tirai!.querySelector('[data-ib-latar]')!.animate({ opacity: 0 }, { duration: 420, delay: 120, easing: 'ease-out', fill: 'forwards' });
  document.querySelectorAll('.lk__kolom > :nth-child(n + 3):nth-child(-n + 8)').forEach((el, i) =>
    el.animate({ transform: ['translateY(36px)', 'none'] }, { duration: 650, delay: 120 + i * 50, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }),
  );
  await isagi.animate(
    [
      { transform: 'none', easing: 'cubic-bezier(0.3, 0, 0.7, 1)' },
      { transform: `translate(${x * 0.5}px, ${y * 0.5 - 50}px) rotate(7deg) scale(${(1 + s) / 2})`, offset: 0.5, easing: 'cubic-bezier(0.3, 0, 0.3, 1)' },
      { transform: `translate(${x}px, ${y}px) rotate(-3deg) scale(${s})` },
    ],
    { duration: 680, fill: 'forwards' },
  ).finished;
  selesai();
  // bingkai "menerima" Isagi: tertekan sedikit lalu kembali
  document.querySelector('.lk__bingkai')?.animate([{ scale: 1 }, { scale: 0.94, offset: 0.35 }, { scale: 1 }], { duration: 380, easing: 'ease-out' });
}

if (jenis && tirai) {
  for (const e of ['pointerdown', 'wheel', 'touchmove', 'keydown'])
    addEventListener(e, () => akar.dataset.intro && selesai(), { once: true, passive: true });
  if (jenis === 'beranda') lompat().catch(selesai);
  else tirai.addEventListener('animationend', (e) => e.target === tirai && selesai());
}
