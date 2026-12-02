// Hasiči Smečno, drobné interakce. Bez externích knihoven.
(function () {
  document.documentElement.classList.remove('no-js');

  // Mobilní menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Postupné zobrazení bloků
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Galerie s náhledem
  var links = document.querySelectorAll('[data-lightbox]');
  if (links.length) {
    var box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Náhled fotografie');
    var img = document.createElement('img');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Zavřít';
    box.appendChild(img);
    box.appendChild(btn);
    document.body.appendChild(box);
    var last = null;
    function close() { box.classList.remove('open'); img.removeAttribute('src'); if (last) last.focus(); }
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        last = a;
        img.src = a.getAttribute('href');
        var t = a.querySelector('img');
        img.alt = t ? t.alt : '';
        box.classList.add('open');
        btn.focus();
      });
    });
    btn.addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
  }

  // Facebook až po kliknutí (do té doby žádné cookies)
  document.querySelectorAll('.fb-embed').forEach(function (box) {
    var btn = box.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var w = Math.min(500, Math.max(280, Math.floor(box.clientWidth - 40)));
      var f = document.createElement('iframe');
      f.title = 'Příspěvky z Facebooku';
      f.loading = 'lazy';
      f.src = 'https://www.facebook.com/plugins/page.php?href=' + encodeURIComponent(box.getAttribute('data-fb')) +
        '&tabs=timeline&width=' + w + '&height=700&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false&locale=cs_CZ';
      f.setAttribute('allow', 'encrypted-media');
      btn.parentNode.replaceWith(f);
    });
  });

  // Filtr členů podle odbornosti
  var crew = document.getElementById('crew');
  document.querySelectorAll('.filter').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || !crew) return;
      g.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var f = b.getAttribute('data-f');
      crew.querySelectorAll('.person').forEach(function (p) {
        p.hidden = f ? (' ' + p.getAttribute('data-spec') + ' ').indexOf(' ' + f + ' ') < 0 : false;
      });
    });
  });

  // YouTube až po kliknutí
  document.querySelectorAll('.yt-embed').forEach(function (box) {
    var b = box.querySelector('button');
    if (!b) return;
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + box.getAttribute('data-yt') + '?autoplay=1&rel=0';
      f.title = 'Video Hasiči 1876 až 2026';
      f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
      f.setAttribute('allowfullscreen', '');
      box.innerHTML = '';
      box.appendChild(f);
    });
  });

  // Rok v patičce
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
