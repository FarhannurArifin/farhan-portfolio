/*
  Bagian ULASAN: ambil komentar asli dari /api/komentar dan tampilkan sebagai kartu log.
  - Teks selalu lewat textContent (aman dari HTML/skrip titipan).
  - ≤ 4 ulasan → kisi biasa; ≥ 5 → dua baris berjalan berlawanan arah (berhenti saat disorot).
  - Kartu masuk dengan sapuan diagonal saat terlihat (CSS, dipicu IntersectionObserver).
  - Komentar baru dari guestbook (event 'tamu:baru') langsung ikut muncul di sini.
*/
import { buatAvatar } from './avatar';

type Komentar = { id: number; nama: string; isi: string; waktu: number; foto?: number };

const akar = document.querySelector<HTMLElement>('[data-ulasan]');

if (akar) {
  const daftar = akar.querySelector<HTMLOListElement>('[data-ulasan-daftar]')!;
  const totalEl = akar.querySelector<HTMLElement>('[data-ulasan-total]')!;
  const baris = akar.querySelector<HTMLElement>('[data-ulasan-baris]')!;
  const gagal = akar.querySelector<HTMLElement>('[data-ulasan-gagal]')!;
  const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let semua: Komentar[] = [];
  let total = 0;
  let angkaTampil = 0;

  const rtf = new Intl.RelativeTimeFormat('id', { numeric: 'auto' });
  const kapan = (ms: number) => {
    const d = (ms - Date.now()) / 1000;
    const satuan: [Intl.RelativeTimeFormatUnit, number][] = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [u, s] of satuan) if (Math.abs(d) >= s) return rtf.format(Math.round(d / s), u);
    return 'baru saja';
  };
  const dua = (n: number) => String(n).padStart(2, '0');

  const kartu = (k: Komentar, i: number, baru = false) => {
    const li = document.createElement('li');
    li.className = 'u-kartu siap' + (baru ? ' baru' : '');
    li.style.setProperty('--i', String(i % 6));
    const b = document.createElement('p');
    b.className = 'u-kartu__baris';
    const no = document.createElement('span');
    no.className = 'u-kartu__no';
    no.textContent = `#${String(k.id).padStart(3, '0')}`;
    const nama = document.createElement('span');
    nama.className = 'u-kartu__nama';
    nama.textContent = k.nama;
    const titik = document.createElement('span');
    titik.className = 'u-kartu__titik';
    titik.setAttribute('aria-hidden', 'true');
    const w = document.createElement('time');
    w.dateTime = new Date(k.waktu).toISOString();
    w.textContent = kapan(k.waktu);
    const av = buatAvatar(k, 'u-kartu__av');
    b.append(av, no, nama, titik, w);
    const isi = document.createElement('p');
    isi.className = 'u-kartu__isi';
    isi.textContent = k.isi;
    li.append(b, isi);
    return li;
  };

  // Angka di tengah cakram menghitung naik
  const tulisAngka = (akhir: number) => {
    const awal = angkaTampil;
    angkaTampil = akhir;
    if (kurangiGerak || akhir === awal) return void (totalEl.textContent = dua(akhir));
    const mulai = performance.now();
    const langkah = (t: number) => {
      const p = Math.min(1, (t - mulai) / 1200);
      const e = 1 - Math.pow(1 - p, 3);
      totalEl.textContent = dua(Math.round(awal + (akhir - awal) * e));
      if (p < 1) requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  };

  // Kartu masuk saat papan terlihat
  const pengamat = new IntersectionObserver(
    (entri) =>
      entri.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('masuk');
        pengamat.unobserve(e.target);
      }),
    { rootMargin: '0px 0px -10% 0px' },
  );

  const gambar = () => {
    daftar.replaceChildren();
    daftar.classList.remove('jalan');
    daftar.dataset.jumlah = String(Math.min(semua.length, 3));
    if (semua.length >= 5) {
      // dua baris berjalan; tiap baris diisi dua kali supaya putarannya mulus
      daftar.classList.add('jalan');
      const atas = semua.filter((_, i) => i % 2 === 0);
      const bawah = semua.filter((_, i) => i % 2 === 1);
      for (const isi of [atas, bawah]) {
        const rel = document.createElement('li');
        rel.className = 'papan__rel';
        rel.style.setProperty('--durasi', `${Math.max(30, isi.length * 9)}s`);
        const ul = document.createElement('ul');
        ul.style.cssText = 'display:contents;list-style:none';
        [...isi, ...isi].forEach((k, j) => {
          const c = kartu(k, j);
          c.classList.add('masuk');
          if (j >= isi.length) (c.setAttribute('aria-hidden', 'true'), (c.inert = true));
          ul.append(c);
        });
        rel.append(ul);
        daftar.append(rel);
      }
      return;
    }
    semua.forEach((k, i) => {
      const c = kartu(k, i);
      daftar.append(c);
      pengamat.observe(c);
    });
  };

  const tulisBaris = () => {
    baris.textContent = `${dua(total)} komentar`;
    if (!total || !semua[0]) return;
    const t = document.createElement('span');
    t.className = 'papan__baru';
    t.textContent = ` · terbaru ${kapan(semua[0].waktu)}`;
    baris.append(t);
  };

  fetch('/api/komentar', { headers: { accept: 'application/json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d: { total: number; data: Komentar[] }) => {
      semua = d.data ?? [];
      total = d.total ?? semua.length;
      gambar();
      tulisBaris();
      // angka dihitung saat cakram terlihat
      const o = new IntersectionObserver((e) => {
        if (!e[0].isIntersecting) return;
        tulisAngka(total);
        o.disconnect();
      });
      o.observe(totalEl);
    })
    .catch(() => {
      daftar.replaceChildren();
      gagal.hidden = false;
      baris.textContent = 'offline';
      totalEl.textContent = '—';
    });

  document.addEventListener('tamu:baru', (e) => {
    const k = (e as CustomEvent<Komentar>).detail;
    if (!k?.id) return;
    semua = [k, ...semua];
    total += 1;
    gambar();
    daftar.querySelector('.u-kartu')?.classList.add('baru', 'masuk');
    tulisBaris();
    tulisAngka(total);
  });
}
