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

// Click a work image to see it larger (with Back/Next and keyboard support)
(function () {
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('.thumb[data-img]'));
  var caseImg = document.querySelector('.case-shot');
  if (!thumbs.length && !caseImg) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Larger view');
  box.hidden = true;
  box.innerHTML =
    '<button class="lb-close" type="button" aria-label="Close">×</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous image">‹</button>' +
    '<figure><img alt=""><figcaption><span class="lb-cap"></span> <a class="lb-full" target="_blank" rel="noopener">Open full size</a></figcaption></figure>' +
    '<button class="lb-next" type="button" aria-label="Next image">›</button>';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  var cap = box.querySelector('.lb-cap');
  var full = box.querySelector('.lb-full');
  var list = [], index = 0, lastFocus = null;

  function largeSrc(src) { return src.replace('img/work/', 'img/work/large/'); }
  function visibleThumbs() {
    return thumbs.filter(function (t) { return !t.closest('.work-card[hidden]') && t.querySelector('img'); });
  }
  function show(i) {
    index = (i + list.length) % list.length;
    var item = list[index];
    big.onerror = function () { big.onerror = null; big.src = item.src; };
    big.src = largeSrc(item.src);
    full.href = largeSrc(item.src);
    big.alt = item.alt;
    cap.textContent = item.caption;
    var multi = list.length > 1;
    box.querySelector('.lb-prev').hidden = !multi;
    box.querySelector('.lb-next').hidden = !multi;
  }
  function open(items, i) {
    list = items; lastFocus = document.activeElement;
    box.hidden = false; document.body.classList.add('lb-open');
    show(i);
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.hidden = true; document.body.classList.remove('lb-open');
    big.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }
  function fromThumb(t) {
    var card = t.closest('.work-card');
    var title = card ? card.querySelector('h3') : null;
    var concept = card && /Concept/.test(card.querySelector('.badges') ? card.querySelector('.badges').textContent : '');
    return {
      src: t.dataset.img,
      alt: t.dataset.alt || '',
      caption: (title ? title.textContent : (t.dataset.alt || '')) + (concept ? ' (concept design)' : '')
    };
  }

  thumbs.forEach(function (t) {
    t.setAttribute('role', 'button');
    t.setAttribute('tabindex', '0');
    t.setAttribute('aria-label', 'View larger: ' + (t.dataset.alt || 'screenshot'));
    function go() {
      if (!t.querySelector('img')) return; // image not loaded yet
      var vis = visibleThumbs();
      open(vis.map(fromThumb), vis.indexOf(t));
    }
    t.addEventListener('click', go);
    t.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    });
  });

  if (caseImg) {
    caseImg.setAttribute('role', 'button');
    caseImg.setAttribute('tabindex', '0');
    function goCase() { open([{ src: caseImg.getAttribute('src'), alt: caseImg.alt, caption: caseImg.alt }], 0); }
    caseImg.addEventListener('click', goCase);
    caseImg.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goCase(); }
    });
  }

  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(index - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(index + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft' && list.length > 1) show(index - 1);
    if (e.key === 'ArrowRight' && list.length > 1) show(index + 1);
  });
})();
