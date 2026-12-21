/*
  Kamus Gerak: istilah UI, animasi & scroll, dijelaskan sederhana + kalimat siap pakai untuk menyuruh AI.
  Tambah istilah: tambah objek di `istilah`. `demo` = nama demo hidup di scripts/kamus.ts (opsional).
  `diWeb` = contoh nyata di website Farhan sendiri (opsional, hanya yang benar-benar ada).
*/
export interface Istilah {
  nama: string;
  arti: string;
  suruh: string; // kalimat contoh untuk AI
  kelompok: 'scroll' | 'mouse' | 'navigasi' | 'tata' | 'gaya' | 'teknik';
  demo?: string;
  diWeb?: { teks: string; href: string };
}

export const kelompokKamus: { id: Istilah['kelompok']; nama: string }[] = [
  { id: 'scroll', nama: 'Gerak saat scroll' },
  { id: 'mouse', nama: 'Ikut mouse & jari' },
  { id: 'navigasi', nama: 'Navigasi' },
  { id: 'tata', nama: 'Tata letak & komponen' },
  { id: 'gaya', nama: 'Gaya visual' },
  { id: 'teknik', nama: 'Waktu & teknik' },
];

export const istilah: Istilah[] = [
  // ---------- Gerak saat scroll ----------
  { kelompok: 'scroll', nama: 'Scroll reveal', demo: 'reveal', arti: 'Isi muncul pelan (memudar + naik sedikit) saat masuk layar.', suruh: 'Tambahkan scroll reveal di setiap kartu, cukup sekali, jangan kedip-kedip.' },
  { kelompok: 'scroll', nama: 'Stagger', demo: 'stagger', arti: 'Beberapa elemen muncul bergiliran, jeda kecil satu per satu, bukan serentak.', suruh: 'Kartu-kartunya muncul dengan stagger 0,08 detik.' },
  { kelompok: 'scroll', nama: 'Parallax', demo: 'parallax', arti: 'Lapisan belakang bergerak lebih lambat dari depan, jadi terasa ada kedalaman.', suruh: 'Beri parallax tipis di foto hero, latar lebih lambat dari teks.', diWeb: { teks: 'Pembuka portofolio (foto gunung)', href: '/portofolio' } },
  { kelompok: 'scroll', nama: 'Scroll-triggered animation', arti: 'Animasi yang dimulai saat bagian tertentu terlihat (pemicunya posisi scroll).', suruh: 'Animasi grafiknya mulai saat bagian ini 30% terlihat.' },
  { kelompok: 'scroll', nama: 'Scrub', arti: 'Animasi menempel ke scroll: scroll maju = animasi maju, scroll mundur = animasi mundur.', suruh: 'Buat animasi logonya scrub mengikuti scroll, bukan jalan sendiri.' },
  { kelompok: 'scroll', nama: 'Pin (sticky section)', arti: 'Satu bagian "ditahan" di layar selama beberapa scroll, sementara isinya berganti.', suruh: 'Pin bagian fitur selama 3 layar scroll, gambarnya berganti tiap langkah.', diWeb: { teks: 'Terowongan foto Journey', href: '/portofolio#perjalanan' } },
  { kelompok: 'scroll', nama: 'Zoom on scroll', arti: 'Teks/gambar membesar saat di-scroll, sering jadi pintu masuk ke bagian berikutnya.', suruh: 'Kata PROJECT membesar saat di-scroll lalu menutup layar.', diWeb: { teks: 'Zoom "PROJECT" di portofolio', href: '/portofolio#karya' } },
  { kelompok: 'scroll', nama: 'Horizontal scroll', arti: 'Scroll ke bawah, tapi isinya bergeser ke samping seperti rel.', suruh: 'Galeri karya bergerak horizontal saat di-scroll ke bawah.' },
  { kelompok: 'scroll', nama: 'Text reveal / split text', demo: 'teks', arti: 'Kalimat dipecah per kata/huruf lalu muncul satu per satu.', suruh: 'Judul hero muncul per kata dengan split text.' },
  { kelompok: 'scroll', nama: 'Counter (angka naik)', demo: 'counter', arti: 'Angka berjalan dari 0 ke nilai aslinya saat terlihat.', suruh: 'Angka statistik pakai counter dari 0 saat terlihat.' },
  { kelompok: 'scroll', nama: 'Scroll progress bar', demo: 'progres', arti: 'Garis tipis di atas yang terisi sesuai seberapa jauh halaman dibaca.', suruh: 'Tambahkan scroll progress bar tipis di atas artikel.' },
  { kelompok: 'scroll', nama: 'Smooth scrolling', arti: 'Scroll terasa meluncur halus, tidak patah-patah. Biasanya pakai Lenis.', suruh: 'Pakai smooth scrolling (Lenis), tapi matikan kalau pengguna minta kurangi gerak.', diWeb: { teks: 'Halaman portofolio', href: '/portofolio' } },
  { kelompok: 'scroll', nama: 'Scroll snap', arti: 'Setelah scroll berhenti, halaman "mengunci" pas di satu kartu/slide.', suruh: 'Slider testimoni pakai scroll snap per kartu.' },
  { kelompok: 'scroll', nama: 'Marquee', demo: 'marquee', arti: 'Teks/logo berjalan terus ke samping tanpa putus.', suruh: 'Logo klien jalan pelan dalam marquee, berhenti saat disentuh.' },

  // ---------- Ikut mouse & jari ----------
  { kelompok: 'mouse', nama: 'Magnetic button', demo: 'magnet', arti: 'Tombol sedikit "tertarik" ke arah kursor, seperti magnet.', suruh: 'Tambahkan magnetic button di tombol utama.' },
  { kelompok: 'mouse', nama: 'Spotlight card', demo: 'spotlight', arti: 'Ada cahaya lembut di kartu yang mengikuti posisi mouse.', suruh: 'Kartu layanan pakai spotlight card mengikuti mouse.' },
  { kelompok: 'mouse', nama: 'Tilt card', demo: 'tilt', arti: 'Kartu miring 3D mengikuti arah mouse.', suruh: 'Kartu produk miring sedikit (tilt) mengikuti mouse, maksimal 8 derajat.' },
  { kelompok: 'mouse', nama: 'Custom cursor', arti: 'Kursor bawaan diganti bentuk sendiri.', suruh: 'Ganti kursor jadi lingkaran kecil yang membesar di atas link.', diWeb: { teks: 'Kursor panah kaca + petir', href: '/portofolio' } },
  { kelompok: 'mouse', nama: 'Hover feedback', demo: 'hover', arti: 'Tanda kecil saat mouse di atas elemen: naik sedikit, warna berubah, bayangan muncul.', suruh: 'Semua kartu punya hover feedback: naik 3px dan garis tepi lebih terang.' },
  { kelompok: 'mouse', nama: 'Ripple', demo: 'ripple', arti: 'Gelombang lingkaran menyebar dari titik yang diketuk.', suruh: 'Tombol beri efek ripple saat diketuk.' },
  { kelompok: 'mouse', nama: 'Swipe', arti: 'Geser jari ke samping untuk ganti kartu/slide di HP.', suruh: 'Kartu bisa di-swipe ke samping di HP.', diWeb: { teks: 'Tumpukan kartu Gratis', href: '/#k-gratis' } },
  { kelompok: 'mouse', nama: 'Drag', arti: 'Elemen bisa ditarik dan dipindah dengan mouse/jari.', suruh: 'Stiker di hero bisa di-drag.' },
  { kelompok: 'mouse', nama: 'Cursor trail', arti: 'Jejak titik/gambar yang mengekor di belakang kursor.', suruh: 'Tambahkan cursor trail halus, hanya di hero.' },

  // ---------- Navigasi ----------
  { kelompok: 'navigasi', nama: 'Sticky header', arti: 'Menu atas tetap menempel di atas saat di-scroll.', suruh: 'Header sticky di atas, latarnya buram setelah scroll 40px.' },
  { kelompok: 'navigasi', nama: 'Hide on scroll', arti: 'Menu sembunyi saat scroll ke bawah, muncul lagi saat scroll ke atas.', suruh: 'Header hide on scroll ke bawah, muncul saat scroll ke atas.', diWeb: { teks: 'Menu portofolio', href: '/portofolio' } },
  { kelompok: 'navigasi', nama: 'Bottom dock / tab bar', arti: 'Menu ikon di bawah layar HP, mudah dijangkau jempol.', suruh: 'Di HP, menu jadi bottom dock 4 ikon.', diWeb: { teks: 'Dok bawah portofolio (HP)', href: '/portofolio' } },
  { kelompok: 'navigasi', nama: 'Dropdown menu', demo: 'dropdown', arti: 'Daftar pilihan yang turun saat tombol diklik.', suruh: 'Menu Produk jadi dropdown berisi 3 link.' },
  { kelompok: 'navigasi', nama: 'Mega menu', arti: 'Dropdown besar berisi banyak kolom link + gambar.', suruh: 'Buat mega menu untuk kategori produk.' },
  { kelompok: 'navigasi', nama: 'Hamburger menu', arti: 'Ikon tiga garis yang membuka menu penuh di HP.', suruh: 'Di HP pakai hamburger menu yang membuka panel dari kanan.' },
  { kelompok: 'navigasi', nama: 'Back to top', demo: 'atas', arti: 'Tombol kecil untuk kembali ke paling atas halaman.', suruh: 'Tambahkan tombol back to top yang muncul setelah scroll 1 layar.' },
  { kelompok: 'navigasi', nama: 'Breadcrumb', arti: 'Jejak lokasi halaman: Beranda › Produk › Ceklis.', suruh: 'Tambahkan breadcrumb di atas judul halaman produk.' },
  { kelompok: 'navigasi', nama: 'Anchor link', arti: 'Link yang melompat ke bagian di halaman yang sama (#kontak).', suruh: 'Tombol "Kontak" melompat ke bagian kontak dengan anchor link.' },

  // ---------- Tata letak & komponen ----------
  { kelompok: 'tata', nama: 'Hero section', arti: 'Layar pertama: judul utama, kalimat singkat, tombol ajakan.', suruh: 'Hero section: judul 1 kalimat, sub 1 baris, 2 tombol.' },
  { kelompok: 'tata', nama: 'CTA (call to action)', arti: 'Tombol ajakan utama, misalnya "Hubungi aku" atau "Ambil gratis".', suruh: 'CTA utama "Ajak kerja sama" diulang di akhir halaman.' },
  { kelompok: 'tata', nama: 'Bento grid', demo: 'bento', arti: 'Kotak-kotak beda ukuran disusun rapi seperti kotak bekal Jepang.', suruh: 'Fitur ditampilkan dalam bento grid 5 kotak.' },
  { kelompok: 'tata', nama: 'Masonry', arti: 'Susunan foto beda tinggi yang saling mengisi seperti tembok bata.', suruh: 'Galeri foto pakai masonry 3 kolom.', diWeb: { teks: 'Galeri foto hobi', href: '/portofolio#hobi' } },
  { kelompok: 'tata', nama: 'Card stack', arti: 'Kartu ditumpuk, kartu depan bisa digeser untuk menampilkan berikutnya.', suruh: 'Produk ditampilkan sebagai card stack dengan tombol berikutnya.', diWeb: { teks: 'Katalog Gratis di beranda', href: '/#k-gratis' } },
  { kelompok: 'tata', nama: 'Accordion', demo: 'akordeon', arti: 'Judul yang bisa dibuka-tutup untuk menampilkan isinya. Cocok untuk FAQ.', suruh: 'FAQ pakai accordion, hanya satu terbuka sekaligus.' },
  { kelompok: 'tata', nama: 'Tabs', demo: 'tab', arti: 'Beberapa isi dalam satu tempat, pindah lewat tombol tab.', suruh: 'Paket harga dipisah dalam tabs Basic / Plus / Max.' },
  { kelompok: 'tata', nama: 'Modal / dialog', arti: 'Jendela kecil yang muncul di atas halaman, latar belakang digelapkan.', suruh: 'Foto dibuka di modal dengan latar gelap buram.' },
  { kelompok: 'tata', nama: 'Drawer / bottom sheet', arti: 'Panel yang keluar dari samping atau bawah layar.', suruh: 'Di HP, filter muncul sebagai bottom sheet.' },
  { kelompok: 'tata', nama: 'Toast', demo: 'toast', arti: 'Pesan kecil sementara di pojok, misalnya "Link tersalin".', suruh: 'Setelah salin, tampilkan toast "Tersalin" 2 detik.' },
  { kelompok: 'tata', nama: 'Tooltip', arti: 'Keterangan kecil yang muncul saat mouse di atas ikon.', suruh: 'Ikon teknologi diberi tooltip berisi namanya.' },
  { kelompok: 'tata', nama: 'Mockup', arti: 'Gambar karya dibingkai laptop/HP/jendela browser supaya terlihat nyata.', suruh: 'Tampilkan karya dalam mockup laptop dan HP.', diWeb: { teks: 'Projects di portofolio', href: '/portofolio#karya' } },

  // ---------- Gaya visual ----------
  { kelompok: 'gaya', nama: 'Glassmorphism', demo: 'kaca', arti: 'Kartu seperti kaca buram: tembus pandang, latar di belakangnya kabur.', suruh: 'Kartu pakai glassmorphism tipis, blur 18px.', diWeb: { teks: 'Kartu di beranda', href: '/' } },
  { kelompok: 'gaya', nama: 'Neumorphism', arti: 'Elemen terlihat "timbul" dari latar dengan bayangan lembut.', suruh: 'Tombol bergaya neumorphism lembut.' },
  { kelompok: 'gaya', nama: 'Gradient mesh / aura', arti: 'Gradasi warna lembut yang menyatu seperti kabut.', suruh: 'Latar hero pakai gradient mesh pelan.' },
  { kelompok: 'gaya', nama: 'Grain / noise', arti: 'Tekstur bintik halus seperti film supaya warna rata tidak terasa datar.', suruh: 'Tambahkan grain tipis 4% di latar.' },
  { kelompok: 'gaya', nama: 'Dark / light mode', arti: 'Dua tema warna, gelap dan terang, bisa diganti pengunjung.', suruh: 'Sediakan dark/light mode dengan token warna yang sama.', diWeb: { teks: 'Tombol tema di beranda', href: '/' } },
  { kelompok: 'gaya', nama: 'Design token', arti: 'Daftar nilai tetap (warna, ukuran, sudut) yang dipakai ulang di seluruh web.', suruh: 'Semua warna pakai design token, jangan kode warna lepas.' },
  { kelompok: 'gaya', nama: 'Skeleton loading', demo: 'skeleton', arti: 'Kotak abu berkilau sebagai tempat isi yang sedang dimuat.', suruh: 'Saat data dimuat, tampilkan skeleton loading.' },
  { kelompok: 'gaya', nama: 'Microinteraction', arti: 'Gerak kecil yang memberi tanda, misalnya centang yang "memantul".', suruh: 'Tambahkan microinteraction saat kotak dicentang.' },
  { kelompok: 'gaya', nama: 'Empty state', arti: 'Tampilan ramah saat belum ada isi, misalnya "Belum ada komentar".', suruh: 'Buat empty state yang ramah untuk daftar komentar.' },

  // ---------- Waktu & teknik ----------
  { kelompok: 'teknik', nama: 'Easing', demo: 'easing', arti: 'Rasa percepatan gerak: mulai cepat lalu melambat terasa alami.', suruh: 'Pakai easing ease-out, jangan linear.' },
  { kelompok: 'teknik', nama: 'Duration', arti: 'Lama animasi. Gerak kecil 0,15–0,3 detik, gerak besar 0,5–0,8 detik.', suruh: 'Durasi hover 0,2 detik, munculnya kartu 0,6 detik.' },
  { kelompok: 'teknik', nama: 'Page transition', arti: 'Animasi saat pindah halaman, misalnya memudar atau menggeser.', suruh: 'Tambahkan page transition memudar antar-halaman (View Transitions).' },
  { kelompok: 'teknik', nama: 'Preloader', arti: 'Layar pembuka sebentar sebelum halaman siap.', suruh: 'Jangan pakai preloader lama, maksimal 1 detik.' },
  { kelompok: 'teknik', nama: 'Lazy load', arti: 'Gambar baru diunduh saat hampir terlihat, jadi halaman cepat dibuka.', suruh: 'Semua gambar di bawah layar pertama pakai lazy load.' },
  { kelompok: 'teknik', nama: 'Reduced motion', arti: 'Pengaturan HP/laptop untuk mengurangi animasi; web yang baik menghormatinya.', suruh: 'Hormati prefers-reduced-motion: animasi besar dimatikan.' },
  { kelompok: 'teknik', nama: 'Transform & opacity', arti: 'Dua sifat yang paling ringan dianimasikan; HP tidak ngelag.', suruh: 'Animasikan hanya transform dan opacity supaya lancar di HP.' },
  { kelompok: 'teknik', nama: 'Responsive', arti: 'Tampilan menyesuaikan ukuran layar: HP, tablet, laptop.', suruh: 'Pastikan responsive, cek di lebar 390px dan 1440px.' },
  { kelompok: 'teknik', nama: 'Mobile-first', arti: 'Dirancang untuk HP dulu, baru dilebarkan untuk laptop.', suruh: 'Desain mobile-first, karena pengunjung datang dari Instagram.' },
  { kelompok: 'teknik', nama: 'Lighthouse', arti: 'Alat dari Google untuk menilai kecepatan, aksesibilitas, dan SEO web (0–100).', suruh: 'Cek Lighthouse HP, target di atas 90.' },
];
