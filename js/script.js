/* Script utama - Personal Portfolio. Semua fitur dijalankan setelah DOM siap. */
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };

  /* 1. Dark / light mode (tersimpan di localStorage bila tersedia) */
  var themeBtn = $('#theme');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.textContent = t === 'dark' ? 'Mode terang' : 'Mode gelap';
    try { localStorage.setItem('theme-v2', t); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem('theme-v2'); } catch (e) {}
  setTheme(saved || 'dark'); /* default gelap agar bintang putih terlihat */
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* Isi link GitHub di sini; selama kosong, link disembunyikan */
  var GITHUB_URL = '';
  /* Tulisan GitHub selalu tampil; jadi link hanya bila GITHUB_URL diisi */
  document.querySelectorAll('.gh').forEach(function (el) {
    el.hidden = false;
    var a = el.tagName === 'A' ? el : el.querySelector('a');
    if (GITHUB_URL) a.href = GITHUB_URL;
    else if (el.tagName === 'A') { el.removeAttribute('href'); el.style.cursor = 'default'; }
    else a.hidden = true;
  });

  /* 2. Hamburger menu */
  var burger = $('#burger'), menu = $('#menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu.classList.remove('open'); });
  }

  /* 3. Animasi saat scroll + skill bar + penghitung angka */
  function animate(el) {
    el.classList.add('in');
    el.querySelectorAll('[data-level]').forEach(function (b) { b.style.width = b.dataset.level + '%'; });
    el.querySelectorAll('[data-count]').forEach(function (n) {
      var target = +n.dataset.count, v = 0;
      var t = setInterval(function () { v++; n.textContent = v; if (v >= target) clearInterval(t); }, 250);
    });
  }
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); } });
    }, { threshold: .15 });
    items.forEach(function (i) { io.observe(i); });
  } else { items.forEach(animate); }

  /* 4. Tombol Back to Top */
  var top = $('#totop');
  window.addEventListener('scroll', function () { top.classList.toggle('show', window.scrollY > 400); });
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* 5. Download CV (dibuat langsung dari browser) */
  var cv = $('#downloadCV');
  if (cv) cv.addEventListener('click', function () {
    var text = 'CURRICULUM VITAE\n\nNama: Tania Ramadhani\nNIM: 265740075\nProgram Studi: Manajemen Informatika\nKampus: AMIK ITMI Medan\nSemester: III\nEmail: taniarmdhani10@gmail.com\nWhatsApp: 083117406945\n\nPendidikan:\n- AMIK ITMI Medan (2025 - sekarang)\n- SMK Swasta Teladan Medan (2022-2025)\n- SMP Ikhwanul Muslimin (2019-2022)\n\nKeahlian: HTML5, CSS3, JavaScript, UI/UX, Git, Microsoft Office\nProyek: LUNARA Food & Drinks, NOVERA, Tinta Malam, Smart Calculator (APK)\n';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    a.download = 'CV-Portfolio.txt';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  /* 6. Filter kategori + lightbox pada Gallery */
  var filters = document.querySelectorAll('[data-filter]');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      document.querySelectorAll('.shot').forEach(function (s) {
        s.classList.toggle('hide', btn.dataset.filter !== 'all' && s.dataset.cat !== btn.dataset.filter);
      });
    });
  });
  var lb = $('#lightbox');
  if (lb) {
    document.querySelectorAll('.shot').forEach(function (s) {
      s.addEventListener('click', function () {
        var img = s.querySelector('img');
        lb.querySelector('img').src = img.src; lb.querySelector('img').alt = img.alt; lb.hidden = false;
      });
    });
    lb.addEventListener('click', function () { lb.hidden = true; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; });
  }

  /* 7. Validasi form kontak */
  var form = $('#form');
  if (form) {
    var rules = {
      nama: function (v) { return v.trim().length >= 3 ? '' : 'Nama minimal 3 karakter.'; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Masukkan email yang valid, contoh: nama@email.com.'; },
      subjek: function (v) { return v.trim().length >= 4 ? '' : 'Subjek minimal 4 karakter.'; },
      pesan: function (v) { return v.trim().length >= 10 ? '' : 'Pesan minimal 10 karakter.'; }
    };
    function check(name) {
      var f = form.elements[name], msg = rules[name](f.value);
      f.classList.toggle('bad', !!msg);
      form.querySelector('[data-for=' + name + ']').textContent = msg;
      return !msg;
    }
    Object.keys(rules).forEach(function (n) { form.elements[n].addEventListener('blur', function () { check(n); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = Object.keys(rules).map(check).every(Boolean);
      $('#ok').hidden = !ok;
      if (ok) {
        var v = function (n) { return form.elements[n].value; };
        location.href = 'mailto:taniarmdhani10@gmail.com?subject=' + encodeURIComponent(v('subjek')) +
          '&body=' + encodeURIComponent(v('pesan') + '\n\n' + v('nama') + ' (' + v('email') + ')');
      }
    });
  }
});

/* ===== V2: bintang, kursor, progress scroll ===== */
document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Latar bintang putih berkedip + parallax + bintang jatuh */
  var c = document.createElement('canvas'); c.id = 'stars'; document.body.prepend(c);
  var x = c.getContext('2d'), W, H, S = [], mx = 0, my = 0, tx = 0, ty = 0, sh = null, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr;
    S = []; for (var i = 0, n = Math.round(innerWidth * innerHeight / 6500); i < n; i++)
      S.push({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.5 + .5) * dpr, a: Math.random() * 6.28, s: calm ? 0 : Math.random() * .02 + .004, z: Math.random() * .8 + .2 });
  }
  size(); addEventListener('resize', size);
  addEventListener('mousemove', function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  function frame() {
    var dark = root.getAttribute('data-theme') === 'dark', col = dark ? '255,255,255' : '8,70,80';
    x.clearRect(0, 0, W, H); tx += (mx - tx) * .04; ty += (my - ty) * .04;
    S.forEach(function (s) {
      s.a += s.s;
      var o = (.25 + .75 * Math.abs(Math.sin(s.a))) * (dark ? 1 : .8);
      var px = ((s.x - tx * s.z * 40 * dpr) % W + W) % W, py = ((s.y - ty * s.z * 40 * dpr) % H + H) % H;
      x.fillStyle = 'rgba(' + col + ',' + o.toFixed(2) + ')';
      x.beginPath(); x.arc(px, py, s.r, 0, 6.283); x.fill();
    });
    if (!calm) {
      if (!sh && Math.random() < .004) sh = { x: Math.random() * W * .8, y: Math.random() * H * .4, l: 0 };
      if (sh) {
        var g = x.createLinearGradient(sh.x, sh.y, sh.x - 140 * dpr, sh.y - 70 * dpr);
        g.addColorStop(0, 'rgba(' + col + ',' + (1 - sh.l / 60).toFixed(2) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
        x.strokeStyle = g; x.lineWidth = 1.6 * dpr; x.beginPath(); x.moveTo(sh.x, sh.y); x.lineTo(sh.x - 140 * dpr, sh.y - 70 * dpr); x.stroke();
        sh.x += 9 * dpr; sh.y += 4.5 * dpr; if (++sh.l > 60) sh = null;
      }
    }
    requestAnimationFrame(frame);
  }
  frame();

  /* Progress bar scroll */
  var sp = document.createElement('div'); sp.id = 'sp'; document.body.appendChild(sp);
  function prog() { var h = root.scrollHeight - innerHeight; sp.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')'; }
  addEventListener('scroll', prog, { passive: true }); prog();

  /* Kursor kustom: titik + cincin yang mengikuti halus */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var d = document.createElement('i'), r = document.createElement('i');
    d.className = 'cur-dot'; r.className = 'cur-ring'; document.body.append(d, r);
    root.classList.add('cursor-on', 'cur-on');
    var px = -100, py = -100, rx = -100, ry = -100, sc = 1, ts = 1;
    addEventListener('mousemove', function (e) { px = e.clientX; py = e.clientY; d.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)'; });
    (function loop() {
      rx += (px - rx) * .16; ry += (py - ry) * .16; sc += (ts - sc) * .2;
      r.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0) scale(' + sc.toFixed(3) + ')';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      var t = e.target, link = t.closest && t.closest('a[href],button,label,.hov,.shot,[data-filter]'), txt = t.closest && t.closest('input,textarea');
      r.classList.toggle('big', !!link); ts = link ? 1.7 : 1;
      d.classList.toggle('hide', !!txt); r.classList.toggle('hide', !!txt);
    });
    document.addEventListener('mousedown', function () { ts = .7; });
    document.addEventListener('mouseup', function () { ts = r.classList.contains('big') ? 1.7 : 1; });
    document.documentElement.addEventListener('mouseleave', function () { d.classList.add('hide'); r.classList.add('hide'); });
    document.documentElement.addEventListener('mouseenter', function () { d.classList.remove('hide'); r.classList.remove('hide'); });
  }
});

/* ===== V2: efek mengetik pada paragraf perkenalan di Home ===== */
document.addEventListener('DOMContentLoaded', function () {
  var el = document.querySelector('.hero .lead');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var full = el.textContent.trim(), i = 0;
  el.setAttribute('aria-label', full);
  el.style.minHeight = el.offsetHeight + 'px'; /* tinggi dikunci agar layout tidak melompat */
  el.textContent = '';
  var txt = document.createTextNode(''), caret = document.createElement('i');
  caret.className = 'type-caret'; caret.setAttribute('aria-hidden', 'true');
  el.append(txt, caret);
  setTimeout(function tick() {
    txt.nodeValue = full.slice(0, ++i);
    if (i < full.length) return setTimeout(tick, 26);
    setTimeout(function () { caret.remove(); }, 2500);
  }, 2000);
});

/* ===== V2: "Welcome to my portfolio" mengetik, lalu paragraf menyusul ===== */
document.addEventListener('DOMContentLoaded', function () {
  var w = document.querySelector('.welcome');
  if (!w) return;
  var span = w.querySelector('span'), full = w.dataset.text, i = 0;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { span.textContent = full; return; }
  setTimeout(function tick() {
    span.textContent = full.slice(0, ++i);
    if (i < full.length) setTimeout(tick, 65);
  }, 400);
});

/* ===== V2: kartu kaca miring 3D + kilau mengikuti mouse ===== */
document.addEventListener('DOMContentLoaded', function () {
  var g = document.getElementById('gcard');
  if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var t = g.querySelector('.gc-tilt');
  g.addEventListener('pointermove', function (e) {
    var r = t.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    t.style.transform = 'rotateY(' + ((x / r.width - .5) * 16) + 'deg) rotateX(' + (-(y / r.height - .5) * 16) + 'deg)';
    t.style.setProperty('--mx', x + 'px'); t.style.setProperty('--my', y + 'px');
  });
  g.addEventListener('pointerleave', function () { t.style.transform = ''; });
});
