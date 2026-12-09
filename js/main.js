/* Koleksiyonlar ürün kaydırıcısı ve hero oklarının davranışı.
   Şimdilik tasarımda tek bir hero görseli ve 4 ürün olduğu için oklar
   yalnızca yeni slayt/ürün eklendiğinde görünür bir etki yapar. */
(function () {
  // --- Koleksiyonlar: oklar ürün satırını kaydırır ---
  var track = document.querySelector('[data-carousel]');
  var prev = document.querySelector('.carousel-btn--prev');
  var next = document.querySelector('.carousel-btn--next');
  if (track && prev && next) {
    var step = 337;
    var update = function () {
      prev.classList.toggle('is-disabled', track.scrollLeft <= 0);
    };
    prev.addEventListener('click', function () { track.scrollBy({ left: -step, behavior: 'smooth' }); });
    next.addEventListener('click', function () { track.scrollBy({ left: step, behavior: 'smooth' }); });
    track.addEventListener('scroll', update);
    update();
  }

  // --- Hero: .hero-slide öğeleri eklenirse oklarla geçiş yapar ---
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    var i = 0;
    var show = function (n) {
      slides[i].hidden = true;
      i = (n + slides.length) % slides.length;
      slides[i].hidden = false;
    };
    document.querySelector('.hero__arrow--prev').addEventListener('click', function () { show(i - 1); });
    document.querySelector('.hero__arrow--next').addEventListener('click', function () { show(i + 1); });
  }
})();
