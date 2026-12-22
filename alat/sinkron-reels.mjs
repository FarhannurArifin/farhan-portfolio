/*
  Menyamakan grid Reels di beranda dengan yang sudah terposting di Instagram.
  Sumber: Documents/studio-motion/posting/posting.json (status "terposting"). Jalankan sebelum build:
    node alat/sinkron-reels.mjs
  Hasil: public/img/reels/<nama>.webp (potongan 3:4 seperti grid profil) + src/content/reels.json
*/
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const web = path.resolve(import.meta.dirname, '..');
const studio = path.resolve(web, '../../studio-motion');
const { hari, lain } = JSON.parse(fs.readFileSync(path.join(studio, 'posting/posting.json'), 'utf8'));

// Hari tanpa tanggal posting ditempatkan tepat sebelum hari sesudahnya
let batas = Infinity;
const urut = [...hari].reverse().filter((h) => h.status === 'terposting').map((h) => {
  batas = Math.min(batas - 1, h.diposting ? Date.parse(h.diposting) : batas - 1);
  return { nama: `hari-${h.hari}`, judul: `Hari ${h.hari}: ${h.judul}`, cover: h.cover, waktu: batas };
});
const semua = [...urut, ...lain.filter((l) => l.status === 'terposting').map((l) => ({ ...l, waktu: Date.parse(l.diposting) || 0 }))]
  .sort((a, b) => b.waktu - a.waktu);
const tampil = semua.slice(0, 6);

const tujuan = path.join(web, 'public/img/reels');
fs.mkdirSync(tujuan, { recursive: true });
await Promise.all(tampil.map((r) =>
  sharp(path.join(studio, r.cover)).extract({ left: 0, top: 240, width: 1080, height: 1440 }).resize(300, 400).webp({ quality: 72 }).toFile(path.join(tujuan, `${r.nama}.webp`))));
const data = { jumlah: semua.length, isi: tampil.map((r) => ({ gambar: `/img/reels/${r.nama}.webp`, judul: r.judul.replaceAll('*', '') })) };
fs.writeFileSync(path.join(web, 'src/content/reels.json'), JSON.stringify(data, null, 2) + '\n');
console.log(`${semua.length} terposting, ${tampil.length} ditampilkan:`, tampil.map((r) => r.nama).join(', '));
