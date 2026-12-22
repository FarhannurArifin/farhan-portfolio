/* Visual kartu ([data-jalan]) hanya bergerak saat terlihat di layar: hemat baterai HP. */
const pantau = new IntersectionObserver((e) => e.forEach((x) => x.target.classList.toggle('jeda', !x.isIntersecting)));
document.querySelectorAll('[data-jalan]').forEach((el) => {
  el.classList.add('jeda');
  pantau.observe(el);
});
