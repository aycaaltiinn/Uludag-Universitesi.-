/* Sayfayı 1920px'lik tasarım tuvaline göre tarayıcı genişliğine oranlar.
   Böylece %100 yakınlaştırmada tüm tasarım (yerleşim, boyutlar, oranlar) bozulmadan
   ekrana sığar; %75 yakınlaştırma gerekmez. */
(function () {
  var DESIGN_WIDTH = 1920;
  var root = document.documentElement;
  function fit() {
    root.style.zoom = 1;
    var w = root.clientWidth || window.innerWidth;
    var k = w / DESIGN_WIDTH;
    root.style.zoom = k;
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
})();
