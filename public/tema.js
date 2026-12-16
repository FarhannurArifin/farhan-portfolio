/* Pasang tema tersimpan SEBELUM halaman tampil (mencegah kedip putih/hitam).
   Hanya menyimpan "gelap"/"terang" di perangkat ini — bukan data pribadi. */
(function () {
  try {
    if (localStorage.getItem('farhan-tema') === 'terang') {
      document.documentElement.setAttribute('data-tema', 'terang');
    }
  } catch (e) {}
})();
