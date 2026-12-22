/* Pasang tema tersimpan SEBELUM halaman tampil (mencegah kedip putih/hitam).
   Hanya menyimpan "gelap"/"terang" di perangkat ini — bukan data pribadi. */
(function () {
  try {
    if (localStorage.getItem('farhan-tema') === 'terang') {
      document.documentElement.setAttribute('data-tema', 'terang');
    }
  } catch (e) {}
})();

/* Intro pembuka: sekali per tab, tidak untuk reduced motion atau tautan langsung ke satu bagian (#karya, dst.). */
(function () {
  try {
    var jenis = { '': 'beranda', '/portofolio': 'porto' }[location.pathname.replace(/\.html$/, '').replace(/\/$/, '')];
    if (!jenis || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (sessionStorage.getItem('farhan-intro-' + jenis)) return;
    sessionStorage.setItem('farhan-intro-' + jenis, '1');
    document.documentElement.setAttribute('data-intro', jenis);
  } catch (e) {}
})();
