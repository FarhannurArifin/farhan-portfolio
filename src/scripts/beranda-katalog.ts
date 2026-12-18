/* Beranda sekarang katalog. Tautan lama ke bagian portofolio (/#karya, /#story-fotografi, dst.) diteruskan ke /portofolio. */
function teruskan() {
  const hash = location.hash;
  if (hash.length > 1 && !document.getElementById(decodeURIComponent(hash.slice(1)))) {
    location.replace(`/portofolio${hash}`);
  }
}
teruskan();
addEventListener('hashchange', teruskan);

/* Tombol Bagikan: menu bagikan bawaan HP, atau salin link di desktop. */
const bagikan = document.querySelector<HTMLButtonElement>('[data-bagikan]');
bagikan?.addEventListener('click', async () => {
  const data = { title: document.title, url: location.origin + '/' };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(data.url);
      const awal = bagikan.textContent;
      bagikan.textContent = 'Link tersalin ✓';
      setTimeout(() => (bagikan.textContent = awal), 1800);
    }
  } catch {
    /* dibatalkan pengguna */
  }
});
