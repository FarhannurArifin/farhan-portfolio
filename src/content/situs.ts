/*
  SEMUA TEKS SITUS ADA DI SINI. Mengedit isi web cukup di file ini.

  Gaya bahasa: seperti guru yang sudah akrab — sopan, jelas, informatif, tidak kaku.
  English hanya untuk istilah yang memang lazim (project, social media, landing page, story).
  Penekanan judul: tulis *seperti ini* → tampil berwarna aksen. Maksimal SATU per judul.

  ⚠️ Cerita hobi masih DRAF tulisan Claude dari poin-poin Farhan. Baca, lalu ganti dengan
  kalimatmu sendiri. Jangan tambahkan klaim yang tidak bisa kamu buktikan.
*/

export const situs = {
  nama: 'Farhannur Arifin',
  namaPendek: 'Farhan',
  gelar: 'S.Kom',
  kota: 'Tarakan, Kalimantan Utara',
  tagline: 'Web builder & social media strategist.',
  deskripsi:
    'Portofolio Farhannur Arifin, S.Kom. Lulusan S1 Informatika yang membangun website modern dengan bantuan AI, berpengalaman hampir 3 tahun di social media (2022–2024), dan memotret sejak 2011.',
  url: 'https://farhanarifin.pages.dev',
  whatsapp: 'https://wa.me/6285348034951',
  instagram: 'https://instagram.com/farhannur.arifin',
  github: 'https://github.com/FarhannurArifin', // ikon GitHub muncul otomatis di Contact
  lynk: 'https://lynk.id/farhannurarifin', // toko template
  tersedia: true, // tampilkan "Open for projects"
};

/** Kontak: tampil sebagai IKON saja (nomor & username tidak ditulis di halaman). */
export const kontakIkon = [
  { ikon: 'wa', label: 'WhatsApp', href: situs.whatsapp },
  { ikon: 'ig', label: 'Instagram', href: situs.instagram },
  { ikon: 'github', label: 'GitHub', href: situs.github },
].filter((k) => k.href);

/** Lima tujuan yang sama di laptop (bar atas) dan HP (tab bawah). */
export const nav = [
  { label: 'Karya', href: '/portofolio#karya', ikon: 'jendela' },
  { label: 'Produk', href: '/portofolio#produk', ikon: 'kode' },
  { label: 'Pengalaman', href: '/portofolio#pengalaman', ikon: 'dokumen' },
  { label: 'Tentang', href: '/tentang', ikon: 'orang' },
  { label: 'Kontak', href: '/portofolio#kontak', ikon: 'pesan' },
];

/** Layar pembuka berlapis: judul naik lewat di belakang badan. */
export const pembuka = {
  kecil: 'Portofolio',
  nama: 'Farhan',
  /** Kartu kaca yang melayang di depan foto. FAKTA saja. kedalaman = seberapa cepat naik saat scroll (0–1). */
  fakta: [
    { ikon: 'toga', teks: 'Informatics Engineering', kedalaman: 0.35 },
    { ikon: 'pin', teks: 'Tarakan, North Kalimantan', kedalaman: 0.6 },
    { ikon: 'hp', kecil: '2022–2024', teks: 'Social Media Specialist, Stock Market Analyst, Public Speaker & Mentor', kedalaman: 0.85 },
    { ikon: 'kamera', teks: 'Photography since 2011', kedalaman: 0.5 },
  ],
};

export const hero = {
  lokasi: 'Tarakan, Kaltara · S.Kom',
  judul: 'About me',
  sub: 'Saya lulusan S1 Informatika dan hampir tiga tahun (2022–2024) mengelola social media serta iklan bisnis. Sekarang saya membangun website yang rapi, cepat dibuka, dan diperhatikan sampai detail terkecil.',
  cta: 'Lihat project',
  ctaKedua: "Let's talk",
};

/** Pita berjalan ala ticker trading. FAKTA saja. ▲ = naik (hijau). */
export const ticker = [
  'PHOTOGRAPHY ▲ SINCE 2011',
  'SOCIAL MEDIA ▲ 3 YRS',
  'WEB ▲ AI-ASSISTED',
  'MLBB ▲ WAKIL KALTARA',
  'BASKETBALL ▲ SEJAK SD',
  'SUPABASE · CLOUDFLARE ▲',
  'PUBLIC SPEAKING ▲',
];

export const tentang = {
  label: '01 · About',
  judul: 'Latar belakang IT, *naluri orang konten*.',
  paragraf: [
    'Halo, saya Farhan, lulusan S1 Informatika. Supaya jelas dari awal: saya bukan full-stack developer. Saya membangun website bersama AI (Claude), berbekal pemahaman HTML, CSS, dan dasar UI/UX. Cara kerja ini biasa disebut vibe coding.',
    'Selama hampir tiga tahun di PT Trader Teknikal (2022–2024), saya memegang social media: mengatur jadwal konten, menjalankan iklan Instagram dan TikTok, membaca data pasar, dan sesekali menjadi pembicara di kelas.',
    'Di luar pekerjaan, saya memotret, bermain basket dan billiard, dan dulu aktif di teater, paduan suara, serta esport. Dari situ saya belajar peka terhadap tampilan, cerita, dan siapa yang menonton.',
  ],
  angka: [
    { nilai: 100, akhiran: '', label: 'Skor aksesibilitas & SEO situs ini (Lighthouse)' },
    { nilai: 2, akhiran: '+ th', label: 'Mengelola social media bisnis (2022–2024)' },
    { nilai: 3, akhiran: '', label: 'Website yang sudah online' },
    { nilai: 6, akhiran: '', label: 'Hobi, masing-masing dengan ceritanya' },
  ],
};

export type Karya = {
  judul: string;
  jenis: string;
  isi: string;
  teknologi: string[];
  url: string; // kosong = tidak ada tautan
  tombol?: string; // teks tombol; kosong = Visit <domain>
  catatanTautan?: string; // teks pengganti tautan
  logo?: string; // file logo (SVG satu warna)
  desktop: string; // screenshot desktop
  hp?: string; // screenshot HP (opsional)
  demo?: boolean; // tandai sebagai contoh/konsep
  label?: string; // teks di bilah jendela browser kalau tidak ada url
};

export const karya = {
  label: '02 · Selected projects',
  judul: 'Dari toko online sampai landing page, *nyaman di semua layar*.',
  lead: 'Semuanya saya bangun dengan vibe coding bersama AI. Tangkapan layar di bawah diambil langsung dari websitenya.',
  daftar: [
    {
      judul: 'farpum.id',
      jenis: 'Toko online · Live',
      isi: 'Toko decant dan parfum preloved di Tarakan. Geser rak botolnya, tekan Semprot untuk melihat wanginya, lalu pilih ukuran dan pesan lewat WhatsApp. Ada juga pencarian parfum, simulasi titip jual, dan panduan cek keaslian. Katalognya tersimpan di database Supabase.',
      teknologi: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'Cloudflare'],
      url: 'https://farpum.id',
      logo: '/img/karya/logo-farpum.svg',
      desktop: '/img/karya/farpum-desktop-v2.webp',
      hp: '/img/karya/farpum-hp-v2.webp',
    },
    {
      judul: 'Template rumah makan',
      jenis: 'Template website · Produk sendiri',
      isi: 'Template website untuk rumah makan. Pembeli memindai QR di meja, memilih makanan, lalu pesanannya masuk ke WhatsApp lengkap dengan nomor meja. Menu, harga, dan fotonya bisa diganti tanpa menulis kode.',
      teknologi: ['HTML', 'CSS', 'JavaScript', 'Cloudflare'],
      url: 'https://demo-rumah-makan.pages.dev/?meja=7',
      tombol: 'Coba demonya',
      desktop: '/img/karya/template-rumah-makan-desktop.webp',
      hp: '/img/karya/template-rumah-makan-hp.webp',
    },
    {
      judul: 'Template toko online',
      jenis: 'Template website · Produk sendiri',
      isi: 'Template website untuk toko kecil. Satu barang memenuhi satu layar, totalnya dihitung otomatis, dan pesanannya masuk ke WhatsApp. Barang, harga, foto, dan warnanya bisa diganti tanpa menulis kode.',
      teknologi: ['HTML', 'CSS', 'JavaScript', 'Cloudflare'],
      url: 'https://demo-toko-online.pages.dev/',
      tombol: 'Coba demonya',
      desktop: '/img/karya/template-toko-online-desktop.webp',
      hp: '/img/karya/template-toko-online-hp.webp',
    },
    {
      judul: 'Portofolio ini',
      jenis: 'Landing page · Live',
      isi: 'Website yang sedang kamu baca ini. Ada tembok karya yang tegak saat di-scroll, mode gelap/terang lewat tali lampu, komentar pengunjung, dan animasi yang kodenya bisa disalin.',
      teknologi: ['Astro', 'TypeScript', 'GSAP', 'Cloudflare'],
      url: 'https://farhanarifin.pages.dev/portofolio',
      desktop: '/img/karya/portofolio-desktop-v4.webp',
      hp: '/img/karya/portofolio-hp-v2.webp',
    },
    {
      judul: 'Studio Wallpaper',
      jenis: 'Web app · Live',
      isi: 'Mengubah 1–30 foto menjadi wallpaper lock screen. Cukup ceritakan keinginanmu dengan bahasa sehari-hari, pilih dari ratusan template, sunting, lalu unduh. Fotonya tetap di HP dan tidak diunggah ke mana pun.',
      teknologi: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
      url: '',
      label: 'studio wallpaper',
      catatanTautan: 'Live · tautan sengaja tidak dipasang di sini',
      desktop: '/img/karya/wallpaper-desktop.webp',
      hp: '/img/karya/wallpaper-hp.webp',
    },
  ] as Karya[],
};

/** Perjalanan: urut waktu. Tahun yang tidak pasti ditulis sebagai fase, bukan angka. */
export const perjalanan = {
  label: '03 · Journey',
  judul: 'Saya memilih kuliah daripada kontrak esport. *Ini ceritanya*.',
  rentang: 'Kelas 6 SD → Now',
  /** Lorong foto 3D (Journey). Foto maju dari kejauhan saat discroll. Teks = isi postingan/papan/arsip, tidak ditambah-tambah.
      src = path tanpa .webp; versi kecil = src + '-640.webp'. */
  arsipKet: 'Scroll pelan-pelan. Klik foto untuk memperbesar.',
  arsip: [
    { src: '/img/foto/farhan-kecil', w: 923, h: 922, kapan: '2011', teks: 'Kamera pertama. Awal hobi fotografi yang masih berjalan sampai hari ini.' },
    { src: '/img/foto/trofi-2012', w: 923, h: 1152, kapan: '2012', teks: '"The Next Generation Photographer" dari Tarakan Photography Community.' },
    { src: '/img/journey/wsec-2013', w: 999, h: 1000, kapan: '2013', teks: 'Bersama tim SMPN 1 Tarakan di World Science Essay Competition, Singapura.' },
    { src: '/img/foto/sertifikat-2014', w: 923, h: 922, kapan: '2014', teks: 'Juara Harapan I lomba fotografi Diskominfo Kota Tarakan.' },
    { src: '/img/journey/teater-2015', w: 999, h: 1030, kapan: '2015', teks: 'Juara 3 teater umum se-Tarakan, Festival Lampion.' },
    { src: '/img/journey/aw-radar-2018', w: 1029, h: 1000, kapan: 'Apr 2018', teks: 'Juara 1 bersama tim AW, Radar Tarakan.' },
    { src: '/img/journey/aw-senggol-2018', w: 1059, h: 790, kapan: 'Jun 2018', teks: 'Juara 1 Senggol Stun!, trofi ke-9 tim AW.' },
    { src: '/img/journey/mlbb-kemerdekaan-2018', w: 1080, h: 1511, kapan: '2018', teks: '1st Winner turnamen Mobile Legends Semangat Kemerdekaan 73.' },
    { src: '/img/journey/paduan-suara-2018', w: 1080, h: 536, kapan: 'Sep 2018', teks: 'Paduan suara di Rakernas FKUB IV.' },
    { src: '/img/journey/basket-2018', w: 1059, h: 1060, kapan: 'Okt 2018', teks: 'Basket bareng MAN Tarakan di Tanjung Selor. Still fun, never die.' },
    { src: '/img/journey/aw-trofi-11-2018', w: 1080, h: 834, kapan: 'Nov 2018', teks: 'Trofi ke-11 untuk tim AW (Auto Win).' },
    { src: '/img/journey/ienc-2019', w: 1059, h: 1059, kapan: 'Jun 2019', teks: 'Juara 2 Tokopedia IENC 2019, regional Kalimantan Utara & Sulawesi Tengah.' },
    { src: '/img/journey/wisuda', w: 1080, h: 1440, kapan: '2026', teks: 'Lulus S1 Informatika, Universitas Widyatama.' },
    { src: '/img/journey/wisuda-saudari', w: 979, h: 1305, kapan: '2026', teks: 'Ditemani saudari ketiga saya yang datang ke Bandung.' },
  ],
  /** Muncul di ujung lorong, setelah foto terakhir lewat. */
  penutup: {
    kecil: 'Plot twist',
    judul: 'Ditawari kontrak tim esport MDL, saya memilih *kuliah*.',
    isi: 'S1 Informatika di Universitas Widyatama, lalu hampir 3 tahun di PT Trader Teknikal (2022–2024). Sekarang semua itu saya satukan untuk membangun website.',
  },
  langkah: [
    { kapan: 'Kelas 6 SD', judul: 'Mulai main basket', isi: 'Olahraga pertama yang saya tekuni, dan sampai sekarang masih saya mainkan.', hobi: 'basket' },
    { kapan: '2011', judul: 'Kamera pertama', isi: 'Awal hobi fotografi yang masih berjalan sampai hari ini.', hobi: 'fotografi', foto: '/img/foto/farhan-kecil.webp' },
    { kapan: '2012', judul: 'Penghargaan foto pertama', isi: '"The Next Generation Photographer" dari Tarakan Photography Community.', hobi: 'fotografi', foto: '/img/foto/trofi-2012.webp' },
    { kapan: '2014', judul: 'Juara Harapan I, lomba foto', isi: 'Lomba fotografi Diskominfo Kota Tarakan. Waktu itu saya bersaing dengan peserta yang sudah SMA.', hobi: 'fotografi', foto: '/img/foto/sertifikat-2014.webp' },
    { kapan: 'SMPN 1 Tarakan', judul: 'Juara teater', isi: 'Belajar tampil, menghafal naskah, dan bekerja sama dengan tim panggung.', hobi: 'teater' },
    { kapan: 'MAN Tarakan', judul: 'Paduan suara & MLBB', isi: 'Ikut paduan suara gabungan SMA se-Tarakan, dan membawa nama Kalimantan Utara di MLBB tingkat nasional.', hobi: 'esport' },
    { kapan: 'Plot twist', judul: 'Tawaran tim esport MDL', isi: 'Saya sempat ditawari kontrak tim esport MDL. Setelah menimbang, saya memilih kuliah.', hobi: 'esport', sorot: true },
    { kapan: 'Kuliah', judul: 'S1 Informatika, Universitas Widyatama', isi: 'Merantau ke Bandung dan lulus sebagai S.Kom. Di sela kuliah, saya mulai serius bermain billiard.', hobi: 'billiard' },
    { kapan: '2022–2024', judul: 'PT Trader Teknikal', isi: 'Social media strategist sekaligus pembicara kelas: konten, iklan Instagram dan TikTok, serta data pasar.' },
    { kapan: 'Now', judul: 'Membangun website', isi: 'Semua pengalaman tadi saya satukan di sini: disiplin, naluri konten, dan vibe coding, dikerjakan dengan konsisten sampai tuntas.' },
  ],
};

export type Sekolah = {
  nama: string;
  jenjang: string;
  jurusan?: string;
  program: string; // baris tebal (jurusan / tingkat)
  ket: string; // baris kecil di bawahnya
  tag: string; // label kecil berbingkai
  logo?: string; // gambar logo; kosong = lencana inisial
  inisial?: string;
  tautan: { label: string; href: string; ikon: 'web' | 'ig' }[];
};

export const pendidikan = {
  label: '04 · Education',
  judul: 'Education',
  lead: 'Klik ikonnya untuk membuka website atau Instagram resmi masing-masing sekolah.',
  daftar: [
    {
      nama: 'Universitas Widyatama',
      program: 'S1 Informatika',
      ket: 'Sarjana Komputer · Bandung',
      tag: 'S.Kom',
      jenjang: 'S1 Informatika · Sarjana Komputer (S.Kom) · Bandung',
      logo: '/img/sekolah/widyatama.webp',
      tautan: [
        { label: 'Website Universitas Widyatama', href: 'https://www.widyatama.ac.id/', ikon: 'web' },
        { label: 'Instagram Universitas Widyatama', href: 'https://www.instagram.com/widyatama.id/', ikon: 'ig' },
      ],
    },
    {
      nama: 'MAN Tarakan',
      program: 'Jurusan IPA',
      ket: 'Madrasah Aliyah · Tarakan',
      tag: 'MA',
      jenjang: 'Madrasah Aliyah',
      jurusan: 'IPA',
      logo: '/img/sekolah/man-tarakan.webp',
      tautan: [
        { label: 'Website MAN Tarakan', href: 'https://www.mantarakan.sch.id/', ikon: 'web' },
        { label: 'Instagram MAN Tarakan', href: 'https://www.instagram.com/man.tarakan/', ikon: 'ig' },
      ],
    },
    {
      nama: 'SMPN 1 Tarakan',
      program: 'Sekolah Menengah Pertama',
      ket: 'Tarakan',
      tag: 'SMP',
      jenjang: 'Sekolah Menengah Pertama',
      logo: '/img/sekolah/smpn1-tarakan.webp',
      tautan: [{ label: 'Instagram SMPN 1 Tarakan', href: 'https://www.instagram.com/smpnegeri1tarakan/', ikon: 'ig' }],
    },
    {
      nama: 'SDN 018 Tarakan',
      program: 'Sekolah Dasar',
      ket: 'Tarakan',
      tag: 'SD',
      jenjang: 'Sekolah Dasar',
      inisial: '018',
      tautan: [],
    },
    {
      nama: 'TK ABA 1 Tarakan',
      program: 'Taman Kanak-kanak',
      ket: 'Tarakan',
      tag: 'TK',
      jenjang: 'Taman Kanak-kanak',
      inisial: 'ABA',
      tautan: [],
    },
  ] as Sekolah[],
};

export type Slide = {
  kicker: string;
  judul: string;
  isi: string;
  foto?: string; // opsional: '/img/foto/xxx.webp' → foto asli tampil di slide
  keterangan?: string; // label kecil di foto, mis. 'Mangrove Tarakan · 2017'
};

export type Hobi = {
  slug: string;
  nama: string;
  sejak: string;
  ringkas: string;
  ilustrasi: 'kamera' | 'suara' | 'topeng' | 'basket' | 'billiard' | 'gamepad';
  warna: string; // warna gelap untuk story & halaman hobi
  panggung: string; // warna latar etalase hobi di beranda (lebih hidup)
  kata: string; // kata raksasa di belakang HP
  sampul?: string; // foto sampul di layar HP (opsional)
  slides: Slide[];
};

export const hobiBagian = {
  label: '05 · Off-screen',
  judul: 'Enam hobi, *enam cerita*.',
  lead: 'Geser, atau tunggu sebentar. Ketuk layar HP-nya untuk membuka story.',
};

export const hobi: Hobi[] = [
  {
    slug: 'fotografi',
    nama: 'Fotografi',
    sejak: 'Since 2011',
    ringkas: 'Memotret sejak 2011, penghargaan pertama di 2012.',
    ilustrasi: 'kamera',
    warna: '#1a1a1b',
    panggung: '#1c1b1d',
    kata: 'PHOTO',
    sampul: '/img/foto/bts-senja-640.webp',
    slides: [
      { kicker: '2011', judul: 'Berawal dari *satu kamera*.', isi: 'Saya mulai memotret tahun 2011. Awalnya iseng, lama-lama jadi kebiasaan: melihat cahaya bagus sedikit saja, langsung terpikir framing-nya.', foto: '/img/foto/farhan-kecil.webp', keterangan: 'Masa awal · dok. pribadi' },
      { kicker: '2012', judul: 'Penghargaan pertama.', isi: '"The Next Generation Photographer" dari Tarakan Photography Community, di Hunting Photo 2012. Penghargaan ini yang membuat saya makin serius.', foto: '/img/foto/trofi-2012.webp', keterangan: 'Tarakan · 2012' },
      { kicker: '2014', judul: 'Juara Harapan I.', isi: 'Lomba fotografi Diskominfo Kota Tarakan. Bukan juara pertama, tetapi saya bisa bersaing dengan peserta yang sudah SMA.', foto: '/img/foto/sertifikat-2014.webp', keterangan: 'Diskominfo Tarakan · 2014' },
      { kicker: 'Portrait', judul: 'Hunting model bersama *PST Tarakan*.', isi: 'Di sini saya belajar mengatur cahaya, pose, dan latar supaya modelnya tetap jadi pusat perhatian.', foto: '/img/foto/model-norma.webp', keterangan: 'Model: Norma Yunita' },
      { kicker: 'Wildlife', judul: 'Bekantan di *mangrove*.', isi: 'Saya potret saat acara Diskominfo Tarakan di kawasan Mangrove Tarakan.', foto: '/img/foto/bekantan-1.webp', keterangan: 'Mangrove Tarakan · 2017' },
      { kicker: 'Aviation', judul: 'Ikut teman *plane spotting*.', isi: 'Teman saya seorang spotter, jadi saya sering ikut menunggu pesawat lewat di pinggir landasan.', foto: '/img/foto/b737.webp', keterangan: 'B737-900ER · Bandara Juwata · 2017' },
      { kicker: 'Human interest', judul: 'Cerita orang biasa.', isi: 'Foto favorit saya justru yang paling sederhana: orang yang sedang bekerja, apa adanya.', foto: '/img/foto/sol-sepatu.webp', keterangan: 'Tarakan · 2017' },
      { kicker: 'Now', judul: 'Mata fotografer di *setiap website*.', isi: 'Cara saya memilih foto, mengatur ruang kosong, dan menentukan fokus di halaman web datang dari kebiasaan memotret.', foto: '/img/foto/bts-jongkok.webp', keterangan: 'Foto oleh @nandika_wahab' },
    ],
  },
  {
    slug: 'esport',
    nama: 'Esport MLBB',
    sejak: 'Sejak MAN',
    ringkas: 'Mewakili Kalimantan Utara, lalu memilih kuliah.',
    ilustrasi: 'gamepad',
    warna: '#1c1b1d',
    panggung: '#242226',
    kata: 'ESPORT',
    sampul: '/img/journey/ienc-2019-640.webp',
    slides: [
      { kicker: 'MAN Tarakan', judul: 'Dari main bareng ke turnamen.', isi: 'Saya mulai serius di Mobile Legends saat di MAN Tarakan, dan tim kami terus juara di turnamen yang kami ikuti.', foto: '/img/journey/aw-radar-2018.webp', keterangan: 'Juara 1 bersama tim AW · Radar Tarakan · Apr 2018' },
      { kicker: '2018', judul: 'Trofi demi trofi.', isi: 'Bersama tim AW (Auto Win), trofi ke-11 kami dapat pada November 2018.', foto: '/img/journey/aw-trofi-11-2018.webp', keterangan: 'Trofi ke-11 tim AW · Nov 2018' },
      { kicker: 'National stage', judul: 'Bawa nama Kalimantan Utara.', isi: 'Kami mewakili Kalimantan Utara dan bertanding melawan tim dari seluruh Indonesia. Di Tokopedia IENC 2019 kami juara 2 regional Kalimantan Utara & Sulawesi Tengah.', foto: '/img/journey/ienc-2019.webp', keterangan: 'Tokopedia IENC 2019 · Jun 2019' },
      { kicker: 'Plot twist', judul: 'Ditawari tim esport MDL, saya pilih *kuliah*.', isi: 'Saya sempat ditawari kontrak tim esport MDL. Bukan keputusan mudah, tapi saya memilih S1 Informatika sampai lulus. Strategi dan kerja tim dari MLBB tetap terbawa sampai sekarang.', foto: '/img/journey/wisuda.webp', keterangan: 'Wisuda · Universitas Widyatama · 2026' },
    ],
  },
  {
    slug: 'basket',
    nama: 'Basket',
    sejak: 'Sejak kelas 6 SD',
    ringkas: 'Olahraga pertama yang saya tekuni.',
    ilustrasi: 'basket',
    warna: '#1e1c1a',
    panggung: '#2a2724',
    kata: 'BASKET',
    sampul: '/img/journey/basket-2018-640.webp',
    slides: [
      { kicker: 'Sejak kelas 6 SD', judul: 'Turun ke lapangan bareng *MAN Tarakan*.', isi: 'Basket olahraga pertama saya, sejak kelas 6 SD. Di MAN Tarakan saya ikut bertanding sampai ke Tanjung Selor. Basketball still fun, never die.', foto: '/img/journey/basket-2018.webp', keterangan: 'Tanjung Selor · Okt 2018' },
    ],
  },
  {
    slug: 'billiard',
    nama: 'Billiard',
    sejak: 'Sejak kuliah',
    ringkas: 'Hobi semasa kuliah yang sempat ditawari jalur lebih serius.',
    ilustrasi: 'billiard',
    warna: '#1a1d1c',
    panggung: '#1f2422',
    sampul: '/img/journey/billiard-2024-640.webp',
    kata: 'BILLIARD',
    slides: [
      { kicker: '30 Jan 2024', judul: 'Juara 2 *Fun Games* Breakshot.', isi: 'Mulai main billiard saat kuliah, lalu ikut Fun Games season 1 di Breakshot Pool Cafe dan meraih juara 2 di minggu ke-4 (saya paling kanan).', foto: '/img/journey/billiard-2024.webp', keterangan: 'Breakshot Pool Cafe · Fun Games season 1' },
    ],
  },
  {
    slug: 'teater',
    nama: 'Teater',
    sejak: 'SMPN 1 Tarakan',
    ringkas: 'Juara teater waktu SMP.',
    ilustrasi: 'topeng',
    warna: '#1f1c1c',
    panggung: '#2b2829',
    kata: 'TEATER',
    sampul: '/img/journey/teater-2015-640.webp',
    slides: [
      { kicker: '2015', judul: 'Juara 3 teater umum *se-Tarakan*.', isi: 'Teater mengajari saya menghafal naskah dan tampil di depan banyak orang. Di Festival Lampion 2015 kami meraih juara 3 teater umum se-Tarakan.', foto: '/img/journey/teater-2015.webp', keterangan: 'Festival Lampion · Sep 2015' },
    ],
  },
  {
    slug: 'paduan-suara',
    nama: 'Paduan suara',
    sejak: 'MAN Tarakan',
    ringkas: 'Paduan suara gabungan SMA se-Tarakan.',
    ilustrasi: 'suara',
    warna: '#1c1c1e',
    panggung: '#262529',
    kata: 'CHOIR',
    sampul: '/img/journey/paduan-suara-2018.webp',
    slides: [
      { kicker: 'MAN Tarakan', judul: 'Satu suara dari banyak sekolah.', isi: 'Saat di MAN Tarakan, saya ikut paduan suara gabungan dari seluruh SMA di Tarakan.', foto: '/img/journey/paduan-suara-2-2018.webp', keterangan: 'Rakernas FKUB IV · 2018' },
      { kicker: 'Sep 2018', judul: 'Tampil di *Rakernas FKUB IV*.', isi: 'Kami tampil dengan busana adat dari berbagai daerah. Pelajarannya: mendengarkan orang lain sama pentingnya dengan bersuara.', foto: '/img/journey/paduan-suara-2018.webp', keterangan: 'Rakernas FKUB IV · 7 September 2018' },
    ],
  },
];

/* ---------- Fotografi: galeri & penghargaan (semua foto dari Instagram @farhannur.arifin) ---------- */
export type Foto = {
  file: string; // nama file di /public/img/foto (ada versi -640 untuk HP)
  w: number;
  h: number;
  judul: string;
  kategori: 'Portrait' | 'Wildlife' | 'Event' | 'Aviation' | 'Human interest' | 'Behind the lens';
  tempat: string;
  tahun?: string;
  alt: string;
  kredit?: string; // isi kalau fotonya BUKAN jepretan Farhan
};

export const lensa = {
  label: '06 · Through my lens',
  judul: 'Memotret sejak 2011. *Ini sebagian hasilnya*.',
  lead: 'Semua foto di bawah adalah jepretan saya sendiri, dari hunting model sampai menunggu pesawat di pinggir landasan. Klik untuk melihat lebih besar.',
};

export const galeri: Foto[] = [
  { file: 'bekantan-1', w: 923, h: 614, judul: 'Bekantan', kategori: 'Wildlife', tempat: 'Mangrove Tarakan', tahun: '2017', alt: 'Dua bekantan duduk di dahan pohon mangrove di antara dedaunan hijau' },
  { file: 'model-norma', w: 923, h: 1152, judul: 'Portrait', kategori: 'Portrait', tempat: 'Tarakan', alt: 'Potret perempuan berhijab cokelat dengan cahaya samping dan latar gelap' },
  { file: 'b737', w: 923, h: 614, judul: 'B737-900ER', kategori: 'Aviation', tempat: 'Bandara Juwata', tahun: '2017', alt: 'Pesawat Boeing 737-900ER dari depan sedang taxi di landasan' },
  { file: 'kartini', w: 923, h: 674, judul: 'Hari Kartini', kategori: 'Event', tempat: 'Tarakan', tahun: '2017', alt: 'Penari perempuan bercaping warna-warni menari di lapangan rumput' },
  { file: 'sol-sepatu', w: 923, h: 615, judul: 'Work work work', kategori: 'Human interest', tempat: 'Tarakan', tahun: '2017', alt: 'Foto hitam putih dua tukang sol sepatu keliling berjalan di trotoar di antara pepohonan' },
  { file: 'model-motor', w: 923, h: 737, judul: 'Hunting bareng PST', kategori: 'Portrait', tempat: 'Tarakan', tahun: '2016', alt: 'Model berjubah merah duduk di motor custom ungu di lapangan aspal' },
  { file: 'c130', w: 923, h: 481, judul: 'C-130H A-1335', kategori: 'Aviation', tempat: 'Lanud Tarakan', tahun: '2017', alt: 'Pesawat Hercules C-130H TNI AU di apron menghadap kamera' },
  { file: 'bekantan-2', w: 923, h: 611, judul: "Don't disturb me", kategori: 'Wildlife', tempat: 'Mangrove Tarakan', tahun: '2017', alt: 'Bekantan memeluk batang pohon dan menatap kamera' },
  { file: 'model-mentari', w: 919, h: 610, judul: 'Hunting sambil beramal', kategori: 'Portrait', tempat: 'Tarakan', tahun: '2016', alt: 'Potret perempuan berambut panjang dengan latar hijau dan bunga merah yang blur' },
];

/** Foto Farhan saat memotret (dipotret orang lain — kreditnya wajib tampil). */
export const balikLensa: Foto[] = [
  { file: 'bts-senja', w: 923, h: 922, judul: 'Siluet senja', kategori: 'Behind the lens', tempat: 'Tarakan', tahun: '2017', alt: 'Siluet Farhan memegang kamera dengan latar matahari terbenam di laut', kredit: '@nandika_wahab' },
  { file: 'bts-pagar', w: 923, h: 1152, judul: 'Work for point', kategori: 'Behind the lens', tempat: 'Bandara Juwata', tahun: '2017', alt: 'Farhan memanjat pagar kawat sambil membawa kamera berlensa tele', kredit: '@nandika_wahab' },
  { file: 'bts-jongkok', w: 923, h: 614, judul: 'Point', kategori: 'Behind the lens', tempat: 'Bandara Juwata', tahun: '2017', alt: 'Farhan berjongkok membidik dengan kamera berlensa tele di tanah berbatu', kredit: '@nandika_wahab' },
];

export const penghargaan = [
  { tahun: '2012', judul: 'The Next Generation Photographer', oleh: 'Tarakan Photography Community · Hunting Photo 2012', file: 'trofi-2012', w: 923, h: 1152, alt: 'Trofi emas dan kartu peserta Hunting Photo 2012 atas nama Farhan Nur Arifin' },
  { tahun: '2014', judul: 'Juara Harapan I, Lomba Fotografi', oleh: 'Diskominfo Kota Tarakan', file: 'sertifikat-2014', w: 923, h: 922, alt: 'Sertifikat dan piala Juara Harapan I Lomba Photografi dari Dinas Komunikasi dan Informatika Kota Tarakan' },
];

export const ulasan = {
  label: 'Komentar',
  judul: 'Kata mereka yang *sudah berkunjung*.',
  lead: 'Semua komentar di sini ditulis sendiri oleh pengunjung lewat kolom Berikan Komentar di bawah.',
  cincin: 'KATA MEREKA · KOMENTAR PENGUNJUNG · FARHANNUR ARIFIN · ',
  ajak: 'Berikan komentarmu',
  ajakKet: 'Satu kalimat pun cukup. Komentarmu akan langsung muncul di sini.',
  gagal: 'Komentar belum bisa dimuat. Silakan muat ulang halaman.',
};

export const kontak = {
  label: '07 · Say hi',
  judul: "Punya ide website? *Let's talk*.",
  isi: 'Portofolio, toko online, atau landing page. Ceritakan saja idenya, nanti kita cari bentuk yang paling pas bersama.',
  pesan: {
    judul: 'Kirim pesan',
    ket: 'Pesanmu langsung masuk ke WhatsApp saya. Biasanya saya balas di hari yang sama.',
    tombol: 'Kirim lewat WhatsApp',
  },
  guestbook: {
    judul: 'Berikan Komentar',
    ket: 'Sudah sampai sini? Silakan tinggalkan jejak. Kritik, saran, atau sekadar sapaan, semuanya saya baca.',
    /** Contoh di kartu pratinjau. Ditandai jelas "Contoh", BUKAN ulasan sungguhan. */
    contoh: [
      { nama: '@namakamu', isi: 'Story hobinya seru, paling suka bagian fotografi 📸' },
      { nama: 'Rina', isi: 'Websitenya rapi dan cepat dibuka di HP. Sukses terus, Farhan!' },
      { nama: '@teman.kuliah', isi: 'Baru tahu ternyata pernah ditawari kontrak esport 😄' },
      { nama: 'Bima', isi: 'Boleh tanya, membuat website seperti ini kira-kira berapa lama?' },
    ],
    kosong: 'Belum ada komentar. Silakan jadi yang pertama ✨',
  },
};

export const footer = {
  catatan: 'Dibangun dengan Astro dan sedikit bantuan AI. Hosted on Cloudflare.',
};

/* ---------- Portofolio baru (Des 2026): karya dulu, cerita di /tentang ---------- */
export const porto = {
  hero: {
    label: 'Web Developer & Techpreneur',
    judul: 'Your business can grow alone. *With me, it grows faster.*',
    sub: 'Aku Farhan, techpreneur: membangun usaha lewat teknologi. Kubuatkan website yang cepat, rapi di HP, dan mudah dipahami pembelimu.',
    foto: '/img/hero-farhan.webp',
    fotoKecil: '/img/hero-farhan-280.webp',
    cv: '/cv/Farhannur-Arifin-CV.pdf',
  },
  /** Tembok karya: hanya tangkapan layar karya & produk asli. */
  tembok: [
    { src: '/img/karya/farpum-desktop-v2.webp', alt: 'farpum.id' },
    { src: '/img/karya/katalog-desktop.webp', alt: 'Katalog produk Farhan' },
    { src: '/img/karya/template-rumah-makan-desktop.webp', alt: 'Template rumah makan' },
    { src: '/img/produk/maskot.webp', alt: 'Panduan maskot' },
    { src: '/img/karya/portofolio-desktop-v4.webp', alt: 'Portofolio ini' },
    { src: '/img/produk/ceklis.webp', alt: 'Ceklis keamanan' },
    { src: '/img/karya/kamus-desktop.webp', alt: 'Kamus Gerak' },
    { src: '/img/karya/wallpaper-desktop.webp', alt: 'Studio Wallpaper' },
    { src: '/img/produk/bot.webp', alt: 'Panduan bot Telegram' },
  ],
  lapis: {
    judul: 'Semua yang kamu lihat di sini *saya bangun sendiri*.',
    sub: 'Website, produk gratis, sampai alat kecil untuk kerja harian. Dibangun bersama AI, lalu diukur dengan Lighthouse.',
  },
  /** Skor Lighthouse HP halaman portofolio, diukur 22 Des 2026. */
  skor: [
    { nilai: 98, label: 'Performance' },
    { nilai: 100, label: 'Accessibility' },
    { nilai: 100, label: 'Best Practices' },
    { nilai: 100, label: 'SEO' },
  ],
  skorTanggal: '22 Des 2026',
  pengalaman: [
    {
      kapan: 'Sekarang',
      judul: 'Web developer & pembuat produk digital',
      tempat: 'Mandiri · Tarakan',
      isi: 'Membangun website dan produk gratis bersama AI, lalu membagikan prosesnya lewat Jurnal Harian di Instagram.',
    },
    {
      kapan: 'Mar 2022 – Okt 2024',
      judul: 'Social Media Specialist, Stock Market Analyst, Public Speaker & Mentor',
      tempat: 'PT Trader Teknikal',
      isi: 'Mengatur jadwal konten, menjalankan iklan Instagram dan TikTok, membaca data pasar, dan sesekali menjadi pembicara di kelas.',
    },
    {
      kapan: '2019 – 2026',
      judul: 'S1 Informatika (S.Kom)',
      tempat: 'Universitas Widyatama, Bandung',
      isi: 'Lulus November 2026. Skripsi tentang aplikasi berbasis Supabase.',
    },
  ],
  konten: {
    judul: 'Prosesnya aku bagikan *setiap hari*.',
    sub: 'Jurnal Harian di Instagram: cara aku membangun web, maskot Isagi, dan bot asisten, dijelaskan pelan-pelan.',
  },
  tentang: {
    judul: 'Di luar layar, *ini ceritaku*.',
    sub: 'Memotret sejak 2011, pernah ditawari kontrak tim esport MDL tapi memilih kuliah, dan masih main basket sampai sekarang. Cerita lengkapnya, pendidikan, dan hobi ada di halaman Tentang.',
  },
};
