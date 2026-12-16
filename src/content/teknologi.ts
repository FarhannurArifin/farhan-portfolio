/*
  Halaman belajar teknologi (/teknologi/html, dst). Chip teknologi di bagian Projects mengarah ke sini.
  Teks ditulis sendiri dengan bahasa sederhana; untuk detail lengkap selalu arahkan ke sumber resmi.
*/
export interface Teknologi {
  slug: string;
  nama: string;
  kepanjangan?: string;
  kategori: string;
  warna: string; // warna khas brand, hanya untuk latar logo
  teksLogo: string; // warna logo di atas warna khas (kontras ≥ 3)
  ringkas: string;
  apa: string[];
  analogi: string;
  jenisJudul: string;
  jenis: { nama: string; ket: string; contoh?: string }[];
  fungsi: string[];
  kode: { bahasa: string; isi: string; ket: string };
  tautan: { label: string; href: string; ket: string }[];
}

export const teknologi: Teknologi[] = [
  {
    slug: 'html',
    nama: 'HTML',
    kepanjangan: 'HyperText Markup Language',
    kategori: 'Bahasa markup · Struktur',
    warna: '#e34f26',
    teksLogo: '#ffffff',
    ringkas: 'Kerangka setiap halaman web: judul, paragraf, gambar, tombol, semuanya disusun dengan HTML.',
    apa: [
      'HTML adalah bahasa penanda (markup) yang dipakai untuk menyusun struktur dan isi halaman web. Browser membaca HTML lalu menampilkannya sebagai halaman yang bisa kamu lihat.',
      'HTML bukan bahasa pemrograman: ia tidak menghitung atau mengambil keputusan. Tugasnya memberi tahu browser "ini judul", "ini paragraf", "ini gambar", lewat tag seperti <h1>, <p>, dan <img>.',
    ],
    analogi: 'Kalau website itu rumah, HTML adalah tiang, dinding, dan ruangannya. CSS catnya, JavaScript listrik dan sakelarnya.',
    jenisJudul: 'Jenis-jenis elemen HTML',
    jenis: [
      { nama: 'Struktur dokumen', ket: 'Kerangka utama setiap halaman.', contoh: '<html> <head> <body>' },
      { nama: 'Elemen semantik', ket: 'Memberi arti pada bagian halaman, membantu mesin pencari dan pembaca layar.', contoh: '<header> <nav> <main> <section> <article> <footer>' },
      { nama: 'Teks', ket: 'Judul bertingkat, paragraf, dan penekanan.', contoh: '<h1>–<h6> <p> <strong> <em>' },
      { nama: 'Tautan & media', ket: 'Menghubungkan halaman dan menampilkan gambar, video, suara.', contoh: '<a> <img> <video> <audio>' },
      { nama: 'Daftar & tabel', ket: 'Menyusun data berurutan atau berbentuk baris-kolom.', contoh: '<ul> <ol> <li> <table>' },
      { nama: 'Formulir', ket: 'Mengambil masukan dari pengunjung, seperti kolom komentar.', contoh: '<form> <label> <input> <textarea> <button>' },
      { nama: 'Metadata', ket: 'Info di balik layar: judul tab, deskripsi untuk Google, file CSS.', contoh: '<title> <meta> <link>' },
    ],
    fungsi: [
      'Menyusun isi halaman agar urut dan mudah dibaca.',
      'Membantu Google memahami isi halaman (SEO).',
      'Membuat halaman bisa dipakai pembaca layar untuk tunanetra (aksesibilitas).',
      'Menjadi wadah tempat CSS dan JavaScript bekerja.',
    ],
    kode: {
      bahasa: 'html',
      ket: 'Halaman paling sederhana: satu judul, satu paragraf, satu tautan.',
      isi: `<!DOCTYPE html>
<html lang="id">
  <head>
    <title>Halo Dunia</title>
  </head>
  <body>
    <h1>Halo, saya Farhan</h1>
    <p>Ini halaman web pertama saya.</p>
    <a href="https://farpum.id">Lihat toko saya</a>
  </body>
</html>`,
    },
    tautan: [
      { label: 'MDN Web Docs: HTML', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML', ket: 'Panduan dan referensi lengkap dari Mozilla.' },
      { label: 'HTML Living Standard (WHATWG)', href: 'https://html.spec.whatwg.org/multipage/', ket: 'Standar resmi HTML yang dipakai semua browser.' },
    ],
  },
  {
    slug: 'css',
    nama: 'CSS',
    kepanjangan: 'Cascading Style Sheets',
    kategori: 'Bahasa gaya · Tampilan',
    warna: '#663399',
    teksLogo: '#ffffff',
    ringkas: 'Yang membuat halaman terlihat rapi dan indah: warna, huruf, jarak, tata letak, sampai animasi.',
    apa: [
      'CSS adalah bahasa untuk mengatur tampilan elemen HTML. Dengan CSS kamu menentukan warna, jenis huruf, ukuran, jarak, posisi, dan bagaimana halaman berubah di layar HP atau laptop.',
      '"Cascading" artinya aturan bisa bertumpuk: aturan yang lebih spesifik atau ditulis belakangan akan menang. Inilah yang membuat satu file CSS bisa mengatur ratusan halaman sekaligus.',
    ],
    analogi: 'HTML itu rumah yang baru selesai dibangun. CSS adalah cat, lantai, perabot, dan penataan ruangnya.',
    jenisJudul: 'Bagian-bagian penting CSS',
    jenis: [
      { nama: 'Cara memasang', ket: 'Langsung di elemen, di dalam <style>, atau file .css terpisah (paling rapi).', contoh: 'style="" · <style> · <link rel="stylesheet">' },
      { nama: 'Selector', ket: 'Cara memilih elemen yang mau diberi gaya.', contoh: 'p · .kartu · #menu · a:hover · ::before' },
      { nama: 'Box model', ket: 'Setiap elemen adalah kotak berisi konten, padding, border, dan margin.', contoh: 'margin padding border' },
      { nama: 'Tata letak', ket: 'Menyusun elemen berdampingan atau dalam kisi.', contoh: 'display: flex · display: grid · position' },
      { nama: 'Responsif', ket: 'Tampilan menyesuaikan ukuran layar.', contoh: '@media · rem · % · vw · clamp()' },
      { nama: 'Animasi', ket: 'Perubahan halus saat hover atau muncul.', contoh: 'transition · @keyframes · animation' },
      { nama: 'Variabel', ket: 'Simpan nilai sekali, pakai di mana-mana (dipakai untuk mode gelap/terang situs ini).', contoh: '--warna-aksen: #ff6436;' },
    ],
    fungsi: [
      'Memberi identitas visual: warna brand, huruf, gaya tombol.',
      'Mengatur tata letak agar nyaman di HP maupun laptop.',
      'Membuat mode gelap dan terang.',
      'Menambah animasi ringan tanpa JavaScript.',
    ],
    kode: {
      bahasa: 'css',
      ket: 'Tombol bulat berwarna oranye yang sedikit mengecil saat ditekan.',
      isi: `.tombol {
  padding: 12px 24px;
  border-radius: 999px;
  background: #ff6436;
  color: white;
  transition: scale 0.2s;
}
.tombol:active {
  scale: 0.96;
}`,
    },
    tautan: [
      { label: 'MDN Web Docs: CSS', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS', ket: 'Panduan dan referensi semua properti CSS.' },
      { label: 'W3C: CSS', href: 'https://www.w3.org/Style/CSS/', ket: 'Lembaga yang menyusun standar resmi CSS.' },
    ],
  },
  {
    slug: 'javascript',
    nama: 'JavaScript',
    kategori: 'Bahasa pemrograman · Interaksi',
    warna: '#f7df1e',
    teksLogo: '#111111',
    ringkas: 'Bahasa pemrograman yang membuat halaman bisa bereaksi: tombol, pop-up, form, animasi, dan data yang berubah.',
    apa: [
      'JavaScript adalah bahasa pemrograman yang berjalan di browser. Dengan JavaScript, halaman bisa merespons klik, mengirim form, mengambil data dari server, dan mengubah isinya tanpa memuat ulang.',
      'Sekarang JavaScript juga bisa berjalan di server (misalnya lewat Node.js atau Cloudflare Workers). Namanya mirip Java, tapi keduanya bahasa yang berbeda.',
    ],
    analogi: 'Di rumah tadi, JavaScript adalah listrik, sakelar, dan bel pintu. Ada yang ditekan, ada yang bereaksi.',
    jenisJudul: 'Konsep dasar JavaScript',
    jenis: [
      { nama: 'Variabel', ket: 'Tempat menyimpan nilai.', contoh: 'let jumlah = 0; const nama = "Farhan";' },
      { nama: 'Tipe data', ket: 'Jenis nilai yang bisa disimpan.', contoh: 'string · number · boolean · array · object · null' },
      { nama: 'Fungsi', ket: 'Kumpulan perintah yang bisa dipanggil berulang.', contoh: 'function sapa() {} · const sapa = () => {}' },
      { nama: 'Kondisi & perulangan', ket: 'Mengambil keputusan dan mengulang pekerjaan.', contoh: 'if / else · for · forEach' },
      { nama: 'DOM', ket: 'Cara JavaScript membaca dan mengubah elemen HTML.', contoh: 'document.querySelector() · addEventListener()' },
      { nama: 'Asinkron', ket: 'Menunggu sesuatu tanpa membuat halaman macet, misalnya mengambil data.', contoh: 'fetch() · async / await · Promise' },
      { nama: 'Modul', ket: 'Memecah kode ke banyak file agar rapi.', contoh: 'import · export' },
    ],
    fungsi: [
      'Membuat tombol, menu, pop-up, dan slider berfungsi.',
      'Mengirim dan mengambil data, seperti kolom komentar di situs ini.',
      'Memeriksa isi form sebelum dikirim.',
      'Membuat animasi dan efek interaktif, seperti kursor kustom.',
    ],
    kode: {
      bahasa: 'js',
      ket: 'Menghitung berapa kali sebuah tombol diklik.',
      isi: `const tombol = document.querySelector('#suka');
let jumlah = 0;

tombol.addEventListener('click', () => {
  jumlah = jumlah + 1;
  tombol.textContent = \`Suka (\${jumlah})\`;
});`,
    },
    tautan: [
      { label: 'MDN Web Docs: JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', ket: 'Tutorial dan referensi lengkap.' },
      { label: 'ECMAScript (TC39)', href: 'https://tc39.es/ecma262/', ket: 'Spesifikasi resmi bahasa JavaScript.' },
    ],
  },
  {
    slug: 'typescript',
    nama: 'TypeScript',
    kategori: 'Bahasa pemrograman · JavaScript bertipe',
    warna: '#3178c6',
    teksLogo: '#ffffff',
    ringkas: 'JavaScript yang diberi "tipe", sehingga banyak kesalahan ketahuan sebelum website dijalankan.',
    apa: [
      'TypeScript adalah JavaScript dengan tambahan tipe data, dikembangkan oleh Microsoft. Kamu menulis kode TypeScript, lalu kode itu diubah (dikompilasi) menjadi JavaScript biasa yang dimengerti browser.',
      'Dengan tipe, editor seperti VS Code bisa memperingatkan kesalahan saat itu juga, misalnya mengisi angka ke tempat yang seharusnya teks, atau salah menulis nama properti.',
    ],
    analogi: 'JavaScript itu menulis surat tanpa pemeriksa ejaan. TypeScript menyalakan pemeriksa ejaannya.',
    jenisJudul: 'Fitur utama TypeScript',
    jenis: [
      { nama: 'Tipe dasar', ket: 'Menyebut jenis nilai sebuah variabel.', contoh: 'let nama: string; let umur: number;' },
      { nama: 'Array & tuple', ket: 'Daftar nilai bertipe sama, atau pasangan dengan urutan tetap.', contoh: 'string[] · [number, string]' },
      { nama: 'Interface & type', ket: 'Bentuk sebuah objek: properti apa saja dan tipenya.', contoh: 'interface Proyek { judul: string }' },
      { nama: 'Union', ket: 'Nilai boleh salah satu dari beberapa pilihan.', contoh: "'gelap' | 'terang'" },
      { nama: 'Properti opsional', ket: 'Properti yang boleh ada, boleh tidak.', contoh: 'foto?: string' },
      { nama: 'Generics', ket: 'Tipe yang bisa dipakai ulang untuk banyak jenis data.', contoh: 'Array<string> · Map<K, V>' },
    ],
    fungsi: [
      'Menangkap kesalahan lebih awal, sebelum pengunjung menemukannya.',
      'Membuat saran otomatis (autocomplete) di editor jauh lebih akurat.',
      'Memudahkan merawat kode yang sudah besar.',
    ],
    kode: {
      bahasa: 'ts',
      ket: 'Bentuk data proyek; kalau salah isi, editor langsung memberi tanda merah.',
      isi: `interface Proyek {
  judul: string;
  teknologi: string[];
  url?: string;
}

const saya: Proyek = {
  judul: 'farpum.id',
  teknologi: ['HTML', 'CSS', 'JavaScript'],
};`,
    },
    tautan: [
      { label: 'Dokumentasi TypeScript', href: 'https://www.typescriptlang.org/docs/', ket: 'Panduan resmi, termasuk "TypeScript for JS programmers".' },
      { label: 'TypeScript Playground', href: 'https://www.typescriptlang.org/play', ket: 'Coba menulis TypeScript langsung di browser.' },
    ],
  },
  {
    slug: 'astro',
    nama: 'Astro',
    kategori: 'Framework web · Situs konten',
    warna: '#bc52ee',
    teksLogo: '#ffffff',
    ringkas: 'Framework untuk membuat website yang cepat. Portofolio yang sedang kamu buka ini dibangun dengan Astro.',
    apa: [
      'Astro adalah framework (kerangka kerja) untuk membangun website, terutama yang berisi banyak konten seperti portofolio, blog, dan landing page.',
      'Astro mengubah kodenya menjadi HTML jadi saat build, lalu hanya mengirim JavaScript untuk bagian yang benar-benar butuh interaksi. Hasilnya halaman terbuka sangat cepat, bahkan di HP dengan sinyal pas-pasan.',
    ],
    analogi: 'Astro seperti dapur katering: masakan disiapkan dulu (build), jadi saat tamu datang tinggal disajikan, tidak perlu memasak di tempat.',
    jenisJudul: 'Bagian-bagian Astro',
    jenis: [
      { nama: 'Komponen .astro', ket: 'File berisi bagian kode (di antara ---) dan bagian HTML.', contoh: 'Hero.astro · Footer.astro' },
      { nama: 'Routing berbasis file', ket: 'Setiap file di folder src/pages otomatis menjadi satu halaman.', contoh: 'src/pages/teknologi/[slug].astro' },
      { nama: 'Layout', ket: 'Kerangka bersama untuk banyak halaman (head, menu, footer).', contoh: 'Dasar.astro' },
      { nama: 'Islands', ket: 'Hanya bagian interaktif yang memuat JavaScript, sisanya HTML statis.', contoh: 'client:load · client:visible' },
      { nama: 'Integrasi', ket: 'Bisa dipadukan dengan React, Vue, Svelte, Tailwind, dan lainnya.', contoh: 'npx astro add react' },
    ],
    fungsi: [
      'Membuat website konten yang sangat cepat dan ramah SEO.',
      'Menyusun halaman dari komponen yang bisa dipakai ulang.',
      'Membuat halaman otomatis dari data, seperti halaman hobi dan halaman ini.',
    ],
    kode: {
      bahasa: 'astro',
      ket: 'Komponen kartu sederhana yang menerima judul dari luar.',
      isi: `---
const { judul } = Astro.props;
---
<article class="kartu">
  <h2>{judul}</h2>
  <slot />
</article>`,
    },
    tautan: [
      { label: 'Dokumentasi Astro', href: 'https://docs.astro.build/', ket: 'Panduan resmi, mulai dari instalasi.' },
      { label: 'astro.build', href: 'https://astro.build/', ket: 'Situs resmi Astro, berisi contoh dan tema.' },
    ],
  },
  {
    slug: 'gsap',
    nama: 'GSAP',
    kepanjangan: 'GreenSock Animation Platform',
    kategori: 'Pustaka JavaScript · Animasi',
    warna: '#0ae448',
    teksLogo: '#111111',
    ringkas: 'Pustaka animasi JavaScript untuk gerakan halus, seperti teks yang muncul berurutan saat halaman di-scroll.',
    apa: [
      'GSAP adalah pustaka (library) JavaScript khusus animasi. Dengan beberapa baris kode, elemen apa pun bisa digeser, diputar, dipudarkan, atau dibesarkan dengan gerakan yang halus.',
      'GSAP terkenal stabil di semua browser dan punya banyak plugin, misalnya ScrollTrigger untuk animasi yang mengikuti scroll. Kini GSAP gratis dipakai, termasuk untuk proyek komersial.',
    ],
    analogi: 'Kalau CSS animation itu lampu yang bisa nyala-mati, GSAP adalah panel lampu panggung: urutan, waktu, dan kecepatan semuanya bisa diatur.',
    jenisJudul: 'Bagian-bagian GSAP',
    jenis: [
      { nama: 'Tween', ket: 'Satu animasi dari satu keadaan ke keadaan lain.', contoh: 'gsap.to() · gsap.from() · gsap.fromTo()' },
      { nama: 'Timeline', ket: 'Merangkai banyak animasi berurutan atau bersamaan.', contoh: 'gsap.timeline()' },
      { nama: 'Easing', ket: 'Karakter gerakan: pelan di awal, memantul, dan lain-lain.', contoh: "ease: 'power3.out'" },
      { nama: 'ScrollTrigger', ket: 'Plugin yang menjalankan animasi saat elemen masuk layar.', contoh: 'scrollTrigger: { trigger: ".kartu" }' },
      { nama: 'Plugin lain', ket: 'Untuk teks, seret-geser, perpindahan tata letak, dan lainnya.', contoh: 'SplitText · Draggable · Flip' },
    ],
    fungsi: [
      'Membuat animasi masuk yang rapi dan berurutan.',
      'Menggerakkan elemen mengikuti scroll (parallax).',
      'Membuat interaksi terasa "hidup" tanpa mengorbankan kecepatan.',
    ],
    kode: {
      bahasa: 'js',
      ket: 'Kartu muncul satu per satu dari bawah.',
      isi: `gsap.from('.kartu', {
  y: 40,
  opacity: 0,
  duration: 0.8,
  stagger: 0.1,
  ease: 'power3.out',
});`,
    },
    tautan: [
      { label: 'Dokumentasi GSAP', href: 'https://gsap.com/docs/v3/', ket: 'Panduan resmi dan daftar semua fungsi.' },
      { label: 'ScrollTrigger', href: 'https://gsap.com/docs/v3/Plugins/ScrollTrigger/', ket: 'Panduan animasi berbasis scroll.' },
    ],
  },
  {
    slug: 'supabase',
    nama: 'Supabase',
    kategori: 'Backend · Database',
    warna: '#3ecf8e',
    teksLogo: '#111111',
    ringkas: 'Backend siap pakai di atas database PostgreSQL: tempat menyimpan data, login pengguna, dan file.',
    apa: [
      'Supabase adalah platform backend open source. Ia menyediakan database PostgreSQL beserta fitur pendukungnya, sehingga kamu bisa membuat aplikasi yang menyimpan data tanpa menyiapkan server sendiri.',
      'Begitu tabel dibuat, Supabase otomatis menyediakan API untuk membaca dan menulis data dari website. Di farpum.id, data katalog parfumnya disimpan di Supabase.',
    ],
    analogi: 'Kalau website itu toko, Supabase adalah gudang beserta penjaganya: menyimpan barang, mencatat, dan memeriksa siapa yang boleh masuk.',
    jenisJudul: 'Layanan di dalam Supabase',
    jenis: [
      { nama: 'Database', ket: 'Database PostgreSQL untuk menyimpan data dalam tabel.', contoh: 'tabel produk, pesanan, pengguna' },
      { nama: 'Auth', ket: 'Daftar dan login pengguna: email, magic link, Google, dan lainnya.' },
      { nama: 'Storage', ket: 'Menyimpan file seperti foto produk.' },
      { nama: 'Realtime', ket: 'Data di layar ikut berubah saat isi database berubah.' },
      { nama: 'Edge Functions', ket: 'Kode kecil yang berjalan di server untuk tugas khusus.' },
      { nama: 'Row Level Security', ket: 'Aturan keamanan per baris data: siapa boleh membaca atau mengubah apa.' },
    ],
    fungsi: [
      'Menyimpan data website, seperti katalog produk.',
      'Menyediakan login pengguna tanpa membuat sistem sendiri.',
      'Menjaga data tetap aman dengan aturan akses.',
    ],
    kode: {
      bahasa: 'js',
      ket: 'Mengambil daftar produk dari tabel "produk".',
      isi: `import { createClient } from '@supabase/supabase-js';

const supabase = createClient(URL_PROYEK, KUNCI_PUBLIK);

const { data, error } = await supabase
  .from('produk')
  .select('nama, harga');`,
    },
    tautan: [
      { label: 'Dokumentasi Supabase', href: 'https://supabase.com/docs', ket: 'Panduan resmi semua layanan Supabase.' },
      { label: 'supabase.com', href: 'https://supabase.com/', ket: 'Situs resmi dan pendaftaran gratis.' },
    ],
  },
  {
    slug: 'cloudflare',
    nama: 'Cloudflare',
    kategori: 'Jaringan · Hosting · Keamanan',
    warna: '#f38020',
    teksLogo: '#111111',
    ringkas: 'Jaringan global yang membuat website cepat dan aman. Situs ini dan farpum.id online lewat Cloudflare.',
    apa: [
      'Cloudflare adalah perusahaan jaringan yang punya server di ratusan kota di seluruh dunia. Website yang memakai Cloudflare dikirim dari server terdekat dengan pengunjung, jadi terbuka lebih cepat.',
      'Selain itu Cloudflare melindungi website dari serangan, menyediakan HTTPS (gembok di browser), dan punya platform untuk developer: hosting, kode server, database, dan penyimpanan file.',
    ],
    analogi: 'Cloudflare seperti jaringan cabang minimarket: barangnya ada di dekat rumahmu, dan ada satpam di setiap pintu.',
    jenisJudul: 'Layanan Cloudflare',
    jenis: [
      { nama: 'CDN', ket: 'Menyimpan salinan website di banyak kota agar cepat dibuka di mana pun.' },
      { nama: 'DNS', ket: 'Menghubungkan nama domain (farpum.id) ke server yang tepat.' },
      { nama: 'SSL/TLS', ket: 'HTTPS gratis, data antara pengunjung dan website terenkripsi.' },
      { nama: 'Pages', ket: 'Hosting website statis. Portofolio ini di-deploy ke Cloudflare Pages.' },
      { nama: 'Workers', ket: 'Kode server kecil yang berjalan dekat dengan pengunjung.' },
      { nama: 'D1', ket: 'Database SQL ringan. Kolom komentar di situs ini disimpan di D1.' },
      { nama: 'R2', ket: 'Penyimpanan file seperti foto dan video.' },
    ],
    fungsi: [
      'Membuat website online dan cepat diakses dari mana saja.',
      'Melindungi website dari serangan dan lalu lintas palsu.',
      'Menjalankan backend ringan tanpa server sendiri.',
    ],
    kode: {
      bahasa: 'bash',
      ket: 'Mengunggah hasil build website ke Cloudflare Pages lewat terminal.',
      isi: `npm run build
npx wrangler pages deploy dist --project-name nama-proyek`,
    },
    tautan: [
      { label: 'Cloudflare Developers', href: 'https://developers.cloudflare.com/', ket: 'Dokumentasi resmi semua layanan Cloudflare.' },
      { label: 'Cloudflare Pages', href: 'https://developers.cloudflare.com/pages/', ket: 'Panduan hosting website di Cloudflare.' },
    ],
  },
  {
    slug: 'vercel',
    nama: 'Vercel',
    kategori: 'Hosting · Deploy',
    warna: '#111111',
    teksLogo: '#ffffff',
    ringkas: 'Platform untuk meng-online-kan website dengan cepat: hubungkan ke GitHub, setiap perubahan otomatis tayang.',
    apa: [
      'Vercel adalah platform hosting untuk website dan aplikasi frontend. Cukup hubungkan repository GitHub, lalu setiap kali kamu mengirim perubahan (push), Vercel otomatis membangun dan menayangkannya.',
      'Vercel juga pembuat Next.js, salah satu framework React yang populer. Studio Wallpaper di portofolio ini di-hosting di Vercel.',
    ],
    analogi: 'Vercel seperti percetakan otomatis: begitu naskah baru masuk, buku langsung dicetak ulang dan dikirim ke toko.',
    jenisJudul: 'Fitur utama Vercel',
    jenis: [
      { nama: 'Deploy dari Git', ket: 'Setiap push ke GitHub otomatis online.' },
      { nama: 'Preview deployment', ket: 'Setiap cabang (branch) mendapat link pratinjau sendiri untuk dicek dulu.' },
      { nama: 'Functions', ket: 'Kode server kecil untuk API, formulir, dan sebagainya.' },
      { nama: 'Domain & SSL', ket: 'Pasang domain sendiri, HTTPS otomatis.' },
      { nama: 'Edge Network', ket: 'Website dikirim dari server terdekat dengan pengunjung.' },
    ],
    fungsi: [
      'Meng-online-kan website tanpa mengurus server.',
      'Membuat alur kerja rapi: ubah kode, push, langsung tayang.',
      'Mengecek perubahan lewat link pratinjau sebelum tayang.',
    ],
    kode: {
      bahasa: 'bash',
      ket: 'Deploy folder proyek ke Vercel lewat terminal.',
      isi: `npm i -g vercel
vercel        # deploy pratinjau
vercel --prod # deploy ke produksi`,
    },
    tautan: [
      { label: 'Dokumentasi Vercel', href: 'https://vercel.com/docs', ket: 'Panduan resmi deploy dan fitur Vercel.' },
      { label: 'vercel.com', href: 'https://vercel.com/', ket: 'Situs resmi dan pendaftaran gratis.' },
    ],
  },
  {
    slug: 'responsive',
    nama: 'Responsive',
    kepanjangan: 'Responsive Web Design',
    kategori: 'Teknik desain · Semua layar',
    warna: '#ff6436',
    teksLogo: '#111111',
    ringkas: 'Teknik membuat satu website yang tetap nyaman dibuka di HP, tablet, maupun laptop.',
    apa: [
      'Responsive web design adalah cara mendesain website agar tata letaknya menyesuaikan ukuran layar. Bukan membuat dua website berbeda, tapi satu website yang "melentur".',
      'Kebanyakan pengunjung sekarang membuka website dari HP, jadi banyak developer memakai pendekatan mobile-first: desain untuk layar kecil dulu, lalu dikembangkan ke layar besar.',
    ],
    analogi: 'Seperti air yang mengikuti bentuk wadahnya: gelas kecil atau ember besar, isinya tetap sama.',
    jenisJudul: 'Teknik-teknik responsif',
    jenis: [
      { nama: 'Meta viewport', ket: 'Memberi tahu HP agar tidak menampilkan versi desktop yang mengecil.', contoh: '<meta name="viewport" content="width=device-width">' },
      { nama: 'Mobile-first', ket: 'Tulis gaya untuk HP dulu, lalu tambah aturan untuk layar lebar.' },
      { nama: 'Media query', ket: 'Aturan CSS yang hanya berlaku di ukuran layar tertentu.', contoh: '@media (min-width: 900px) { … }' },
      { nama: 'Flexbox & Grid', ket: 'Tata letak yang bisa menyusut, melebar, dan pindah baris.', contoh: 'display: grid; grid-template-columns: repeat(auto-fit, …)' },
      { nama: 'Satuan relatif', ket: 'Ukuran mengikuti layar atau huruf, bukan piksel tetap.', contoh: 'rem · % · vw · clamp()' },
      { nama: 'Gambar responsif', ket: 'Browser memilih ukuran gambar yang pas untuk layar.', contoh: 'srcset · sizes · <picture>' },
    ],
    fungsi: [
      'Website nyaman dibaca di semua perangkat.',
      'Gambar lebih ringan di HP, halaman lebih cepat.',
      'Google memprioritaskan website yang ramah HP.',
    ],
    kode: {
      bahasa: 'css',
      ket: 'Satu kolom di HP, tiga kolom di layar lebar.',
      isi: `.galeri {
  display: grid;
  gap: 16px;
}
@media (min-width: 900px) {
  .galeri {
    grid-template-columns: repeat(3, 1fr);
  }
}`,
    },
    tautan: [
      { label: 'MDN: Responsive design', href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design', ket: 'Pelajaran dasar desain responsif.' },
      { label: 'web.dev: Responsive design', href: 'https://web.dev/articles/responsive-web-design-basics', ket: 'Panduan dari tim Chrome di Google.' },
    ],
  },
];

export const slugTeknologi = (nama: string) => teknologi.find((t) => t.nama === nama)?.slug;
