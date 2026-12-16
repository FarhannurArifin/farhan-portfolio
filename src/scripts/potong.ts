/*
  Pilih & atur foto profil (crop bulat) — tanpa library.
  - File maks 7 MB. Gambar dibaca di perangkat pengunjung, tidak dikirim sebelum dipakai.
  - Geser (mouse/jari), cubit dua jari, roda mouse, atau slider untuk memperbesar.
  - Gambar selalu menutup lingkaran penuh (tidak bisa digeser sampai ada sisi kosong).
  - Hasil: 480×480 (tajam di layar HP 3×), WebP atau JPEG, < 300 KB.
*/
const MAKS_FILE = 7 * 1024 * 1024;
const SISI = 480;
const MAKS_KIRIM = 290_000;

type Opsi = {
  tombol: HTMLElement;
  input: HTMLInputElement;
  dialog: HTMLDialogElement;
  galat: (pesan: string) => void;
  jadi: (blob: Blob) => void;
};

const jadikanBlob = (c: HTMLCanvasElement, tipe: string, q: number) =>
  new Promise<Blob | null>((ok) => c.toBlob(ok, tipe, q));

export function pasangFoto(_akar: HTMLElement, o: Opsi) {
  const panggung = o.dialog.querySelector<HTMLElement>('[data-potong-panggung]')!;
  const gambar = o.dialog.querySelector<HTMLImageElement>('[data-potong-gambar]')!;
  const zoom = o.dialog.querySelector<HTMLInputElement>('[data-potong-zoom]')!;
  let url = '';
  let w = 0;
  let h = 0;
  let S = 0; // sisi panggung (px)
  let dasar = 1; // skala supaya gambar pas menutup panggung
  let z = 1;
  let x = 0;
  let y = 0;

  const jepit = () => {
    const sk = dasar * z;
    x = Math.min(0, Math.max(S - w * sk, x));
    y = Math.min(0, Math.max(S - h * sk, y));
  };
  const gambarUlang = () => {
    jepit();
    gambar.style.transform = `translate(${x}px, ${y}px) scale(${dasar * z})`;
  };
  /** Ubah zoom dengan titik (px, py) di panggung tetap di tempatnya. */
  const aturZoom = (baru: number, px = S / 2, py = S / 2) => {
    baru = Math.min(4, Math.max(1, baru));
    const lama = dasar * z;
    const sk = dasar * baru;
    x = px - ((px - x) / lama) * sk;
    y = py - ((py - y) / lama) * sk;
    z = baru;
    zoom.value = String(z);
    gambarUlang();
  };

  const siapkan = () => {
    S = panggung.clientWidth;
    dasar = S / Math.min(w, h);
    z = 1;
    zoom.value = '1';
    x = (S - w * dasar) / 2;
    y = (S - h * dasar) / 2;
    gambarUlang();
  };

  o.tombol.addEventListener('click', () => o.input.click());
  o.input.addEventListener('change', () => {
    const f = o.input.files?.[0];
    o.input.value = '';
    if (!f) return;
    if (!f.type.startsWith('image/') && !/\.(heic|heif)$/i.test(f.name)) return o.galat('File ini bukan gambar. Pilih foto JPG atau PNG, ya.');
    if (f.size > MAKS_FILE) return o.galat(`Ukuran foto ${(f.size / 1048576).toFixed(1)} MB. Maksimal 7 MB, ya.`);
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(f);
    gambar.onload = () => {
      w = gambar.naturalWidth;
      h = gambar.naturalHeight;
      gambar.style.width = `${w}px`;
      gambar.style.height = `${h}px`;
      o.dialog.showModal();
      requestAnimationFrame(siapkan);
    };
    gambar.onerror = () => o.galat('Foto ini belum bisa dibaca browser-mu. Coba pilih foto JPG atau PNG.');
    gambar.src = url;
  });

  // geser & cubit
  const jari = new Map<number, { x: number; y: number }>();
  let jarakAwal = 0;
  let zoomAwal = 1;
  panggung.addEventListener('pointerdown', (e) => {
    panggung.setPointerCapture(e.pointerId);
    jari.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (jari.size === 2) {
      const [a, b] = [...jari.values()];
      jarakAwal = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAwal = z;
    }
  });
  panggung.addEventListener('pointermove', (e) => {
    const lama = jari.get(e.pointerId);
    if (!lama) return;
    const kini = { x: e.clientX, y: e.clientY };
    jari.set(e.pointerId, kini);
    if (jari.size === 1) {
      x += kini.x - lama.x;
      y += kini.y - lama.y;
      gambarUlang();
    } else if (jari.size === 2 && jarakAwal) {
      const [a, b] = [...jari.values()];
      const r = panggung.getBoundingClientRect();
      aturZoom(zoomAwal * (Math.hypot(a.x - b.x, a.y - b.y) / jarakAwal), (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
    }
  });
  const lepas = (e: PointerEvent) => {
    jari.delete(e.pointerId);
    jarakAwal = 0;
  };
  panggung.addEventListener('pointerup', lepas);
  panggung.addEventListener('pointercancel', lepas);
  panggung.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const r = panggung.getBoundingClientRect();
      aturZoom(z * Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
    },
    { passive: false },
  );
  zoom.addEventListener('input', () => aturZoom(Number(zoom.value)));
  addEventListener('resize', () => o.dialog.open && siapkan());

  const tutup = () => {
    o.dialog.close();
    jari.clear();
  };
  o.dialog.querySelector('[data-potong-batal]')!.addEventListener('click', tutup);
  o.dialog.querySelector('[data-potong-pakai]')!.addEventListener('click', async () => {
    const sk = dasar * z;
    const c = document.createElement('canvas');
    c.width = c.height = SISI;
    const g = c.getContext('2d')!;
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(gambar, -x / sk, -y / sk, S / sk, S / sk, 0, 0, SISI, SISI);
    // WebP kalau browser bisa (Chrome/Android); Safari otomatis jatuh ke JPEG
    let blob = await jadikanBlob(c, 'image/webp', 0.9);
    if (!blob || blob.type !== 'image/webp') blob = await jadikanBlob(c, 'image/jpeg', 0.9);
    for (const q of [0.82, 0.72, 0.6]) {
      if (!blob || blob.size <= MAKS_KIRIM) break;
      blob = await jadikanBlob(c, 'image/jpeg', q);
    }
    if (!blob) return o.galat('Foto belum berhasil diproses. Coba lagi, ya.');
    tutup();
    o.jadi(blob);
  });
}
