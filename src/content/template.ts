/*
  Katalog template website = /template. Isi harus jujur: hanya fitur yang benar-benar ada di paketnya.
  Aset tiap template di public/template/: <id>.mp4 (klip pendek), <id>-hp.webp (gambar diam), <id>-laptop.webp, qr-<id>.svg.
*/
export interface Template {
  id: string;
  nama: string;
  untuk: string;
  ket: string;
  demo: string;
  detail?: string; // kosong = halaman detail belum dibuat
  latar: string;
  teks: string;
  tombol: string;
  tombolTeks: string;
  huruf: 'yeseva' | 'archivo';
}
export const template: Template[] = [
  {
    id: 'rumah-makan', nama: 'Rumah makan', untuk: 'Rumah makan, warung, angkringan',
    ket: 'Pembeli memindai QR di meja, memutar piring, lalu pesanannya masuk ke WhatsApp.',
    demo: 'https://demo-rumah-makan.pages.dev/?meja=7', detail: '/template/rumah-makan',
    latar: '#14493a', teks: '#fbfcf8', tombol: '#f4c531', tombolTeks: '#0b2c21', huruf: 'yeseva',
  },
  {
    id: 'toko-online', nama: 'Toko online', untuk: 'Kerajinan, dekorasi, barang buatan sendiri',
    ket: 'Satu barang memenuhi satu layar, dan warnanya bisa diganti. Pesannya lewat WhatsApp.',
    demo: 'https://demo-toko-online.pages.dev/', detail: '/template/toko-online',
    latar: '#a5ccb7', teks: '#6d1522', tombol: '#6d1522', tombolTeks: '#e9f3ed', huruf: 'archivo',
  },
];
