// Mobile menu, scroll reveals and tagline word reveal.
// Motion uses the base curve and IntersectionObserver only.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll reveals, once each.
  var revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  // Tagline word reveal.
  var tagline = document.getElementById('tagline-text');
  if (tagline) {
    var words = tagline.textContent.trim().split(/\s+/);
    tagline.textContent = '';
    var spans = words.map(function (word) {
      var span = document.createElement('span');
      span.className = 'word';
      span.textContent = word;
      tagline.appendChild(span);
      tagline.appendChild(document.createTextNode(' '));
      return span;
    });
    if (reduceMotion || !('IntersectionObserver' in window)) {
      spans.forEach(function (s) { s.classList.add('on'); });
    } else {
      var wordObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('on');
            wordObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      spans.forEach(function (s) { wordObserver.observe(s); });
    }
  }
})();
