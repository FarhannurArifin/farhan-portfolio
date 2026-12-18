/* Ceklis interaktif: hitung yang dicentang, simpan di perangkat pengunjung, tombol cetak/simpan PDF. */
const KUNCI = 'farhan-ceklis-keamanan';
const kotak = Array.from(document.querySelectorAll<HTMLInputElement>('[data-ck-kotak]'));
const jumlah = document.querySelector('[data-ck-jumlah]');
const bar = document.querySelector<HTMLElement>('[data-ck-bar]');
const cetak = document.querySelector<HTMLButtonElement>('[data-ck-cetak]');

function baca(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KUNCI) ?? '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function perbarui() {
  const tercentang = kotak.filter((k) => k.checked);
  if (jumlah) jumlah.textContent = String(tercentang.length);
  if (bar) bar.style.width = `${(tercentang.length / Math.max(1, kotak.length)) * 100}%`;
  try {
    localStorage.setItem(KUNCI, JSON.stringify(tercentang.map((k) => k.id)));
  } catch {
    /* mode privat: abaikan */
  }
}

const tersimpan = new Set(baca());
kotak.forEach((k) => {
  k.checked = tersimpan.has(k.id);
  k.addEventListener('change', perbarui);
});
perbarui();

if (cetak) {
  cetak.hidden = false;
  cetak.addEventListener('click', () => window.print());
}
