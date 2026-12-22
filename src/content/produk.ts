/*
  Katalog produk digital = BERANDA (/). Mulai dari yang gratis.
  Tambah produk baru: tambah objek di `kelompok[...].isi`. Kalau produknya punya halaman sendiri, pakai href '/produk/<slug>'.
  Isi harus jujur: hanya yang benar-benar sudah ada & sudah dipakai sendiri.
*/
export interface Produk {
  judul: string;
  ket: string;
  href: string;
  jenis: string; // label mono, mis. "Ceklis"
  ukuran: string; // mis. "17 poin"
  label?: string; // mis. "Baru"
  aksi: string; // teks tombol, mis. "Buka ceklis"
  luar?: boolean; // tautan ke situs lain
  gambar?: string; // pratinjau di jendela kartu, mis. '/img/produk/maskot.webp' (640x560)
  alamat?: string; // teks bilah alamat di jendela, mis. '/panduan/maskot'
}
export interface Kelompok {
  id: string;
  nama: string;
  satuan: string;
  ikon: string; // nama di components/Ikon.astro
  isi: Produk[];
}

export const katalog: { kelompok: Kelompok[] } = {
  kelompok: [
    {
      id: 'gratis',
      nama: 'Gratis',
      satuan: 'produk',
      ikon: 'hadiah',
      isi: [
        {
          judul: 'Bikin maskot yang bisa ngobrol',
          ket: 'Cara aku membuat Isagi: wajah di Gemini, puluhan ekspresi, suaraku sendiri, sampai mulutnya ikut bicara di video.',
          href: '/panduan/maskot/',
          jenis: 'Panduan',
          ukuran: '12 prompt',
          label: 'Baru',
          aksi: 'Buka panduan gratis',
          gambar: '/img/produk/maskot.webp',
          alamat: '/panduan/maskot',
        },
        {
          judul: 'Bikin bot asisten pribadi pakai Claude',
          ket: 'Bot Telegram yang mengumpulkan referensi, aset, dan voice note-ku. Dijelaskan dari nol, gampang diikuti.',
          href: '/panduan/bot/',
          jenis: 'Panduan',
          ukuran: '9 langkah',
          label: 'Baru',
          aksi: 'Buka panduan gratis',
          gambar: '/img/produk/bot.webp',
          alamat: '/panduan/bot',
        },
        {
          judul: 'Ceklis keamanan website UMKM',
          ket: '17 hal yang aku periksa waktu mengaudit website-ku sendiri, lengkap dengan cara mengeceknya.',
          href: '/produk/ceklis-keamanan',
          jenis: 'Ceklis',
          ukuran: '17 poin',
          aksi: 'Buka ceklis gratis',
          gambar: '/img/produk/ceklis.webp',
          alamat: '/produk/ceklis-keamanan',
        },
      ],
    },
    {
      id: 'belajar',
      nama: 'Belajar web',
      satuan: 'panduan',
      ikon: 'kode',
      isi: [
        {
          judul: 'Belajar teknologi web',
          ket: 'Penjelasan sederhana 10 teknologi yang aku pakai membangun website, plus contoh kode.',
          href: '/teknologi',
          jenis: 'Panduan',
          ukuran: '10 teknologi',
          aksi: 'Mulai belajar',
        },
      ],
    },
  ],
};

/* ---------- Ceklis keamanan ---------- */
export interface Cek {
  judul: string;
  kenapa: string;
  cara: string;
}
export interface BagianCek {
  nama: string;
  isi: Cek[];
}

export const ceklisKeamanan: BagianCek[] = [
  {
    nama: 'Akun & kunci rahasia',
    isi: [
      {
        judul: 'Verifikasi 2 langkah di semua akun penting',
        kenapa: 'Kalau password bocor, orang lain tetap tidak bisa masuk tanpa kode dari HP-mu.',
        cara: 'Nyalakan 2FA di akun hosting, domain, email, dan GitHub.',
      },
      {
        judul: 'Tidak ada password atau API key di dalam kode',
        kenapa: 'Repo publik bisa dibaca siapa saja, termasuk riwayat lamanya.',
        cara: 'Cari kata "key", "secret", "password" di seluruh riwayat repo, bukan hanya versi terbaru.',
      },
      {
        judul: 'Kunci rahasia disimpan sebagai "secret" di hosting',
        kenapa: 'Kunci tetap dipakai server tapi tidak pernah ikut terkirim ke browser pengunjung.',
        cara: 'Pakai fitur secret / environment variable di Cloudflare, Vercel, atau Supabase.',
      },
    ],
  },
  {
    nama: 'Header keamanan',
    isi: [
      {
        judul: 'HTTPS wajib (HSTS)',
        kenapa: 'Browser dipaksa selalu memakai koneksi terenkripsi.',
        cara: 'Pastikan ada header Strict-Transport-Security.',
      },
      {
        judul: 'Content-Security-Policy',
        kenapa: 'Browser hanya menjalankan skrip dari situsmu sendiri, jadi skrip sisipan orang lain ditolak.',
        cara: "Mulai dari script-src 'self', lalu tambah hanya yang memang dibutuhkan.",
      },
      {
        judul: 'Header pelindung dasar',
        kenapa: 'Mencegah browser salah membaca jenis file dan membatasi akses kamera, mikrofon, lokasi.',
        cara: 'X-Content-Type-Options: nosniff, Referrer-Policy, dan Permissions-Policy.',
      },
      {
        judul: 'Web tidak bisa dibungkus situs lain',
        kenapa: 'Mencegah websitemu ditampilkan diam-diam di dalam situs penipu (clickjacking).',
        cara: "Tambahkan frame-ancestors 'none' di Content-Security-Policy.",
      },
    ],
  },
  {
    nama: 'Formulir & data pengunjung',
    isi: [
      {
        judul: 'Batasi jumlah kiriman (rate limit)',
        kenapa: 'Formulir tidak bisa dibanjiri spam ratusan kali per menit.',
        cara: 'Cek batas dan simpan data dalam satu langkah, supaya kiriman serentak tidak lolos bersamaan.',
      },
      {
        judul: 'Tolak kiriman dari situs lain',
        kenapa: 'Situs lain tidak bisa diam-diam mengirim data ke formulirmu.',
        cara: 'Server memeriksa header Origin dan menolak yang bukan dari domainmu.',
      },
      {
        judul: 'Batasi ukuran kiriman',
        kenapa: 'Kiriman raksasa bisa membuat server berat atau database penuh.',
        cara: 'Tolak permintaan yang terlalu besar sebelum isinya dibaca.',
      },
      {
        judul: 'Teks pengunjung ditampilkan sebagai teks biasa',
        kenapa: 'Kode jahat yang diketik di kolom komentar tidak ikut dijalankan (XSS).',
        cara: 'Pakai textContent, jangan innerHTML, untuk isi dari pengunjung.',
      },
      {
        judul: 'Query database pakai parameter',
        kenapa: 'Isian pengunjung tidak bisa mengubah perintah database (SQL injection).',
        cara: 'Pakai tanda ? atau binding, jangan menyambung teks isian ke dalam query.',
      },
      {
        judul: 'IP pengunjung tidak disimpan mentah',
        kenapa: 'Kalau database bocor, data pribadi pengunjung tetap aman.',
        cara: 'Simpan hash IP yang dicampur "garam" rahasia, bukan IP aslinya.',
      },
      {
        judul: 'Nomor & email tidak dipajang mentah',
        kenapa: 'Bot pengumpul nomor dan email tidak bisa memanennya untuk spam.',
        cara: 'Tampilkan sebagai tombol atau ikon tautan saja.',
      },
    ],
  },
  {
    nama: 'Halaman & file',
    isi: [
      {
        judul: 'Halaman 404 sungguhan',
        kenapa: 'Alamat yang tidak ada harus menjawab "tidak ditemukan", bukan diam-diam menampilkan beranda.',
        cara: 'Buka alamat ngawur di webmu, lalu lihat status di DevTools > Network. Harus 404.',
      },
      {
        judul: 'File rahasia tidak bisa dibuka publik',
        kenapa: 'File seperti .env atau file konfigurasi sering berisi kunci rahasia.',
        cara: 'Coba buka namadomain/.env di browser. Harus 404, bukan isi file.',
      },
      {
        judul: 'Paket rutin dicek',
        kenapa: 'Celah sering datang dari library yang dipakai, bukan dari kodemu sendiri.',
        cara: 'Jalankan npm audit tiap bulan dan baca dulu sebelum meng-update.',
      },
    ],
  },
];
