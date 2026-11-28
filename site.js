// Mobile menu
document.querySelectorAll('.menu-toggle').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var nav = document.querySelector('nav.main');
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});

// Portfolio filters
(function () {
  var buttons = document.querySelectorAll('.filters button');
  var cards = document.querySelectorAll('.work-card');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      var f = btn.dataset.filter;
      cards.forEach(function (c) {
        c.hidden = !(f === 'all' || c.dataset.cat.split(' ').indexOf(f) !== -1);
      });
    });
  });
})();

// Swap screenshot placeholders for real images once they exist in img/work/
document.querySelectorAll('.thumb[data-img]').forEach(function (t) {
  var img = new Image();
  img.alt = t.dataset.alt || '';
  img.onload = function () { t.appendChild(img); };
  img.src = t.dataset.img;
});
