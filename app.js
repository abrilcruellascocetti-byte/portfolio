/* Arma el portfolio a partir de content/site.json.
   El contenido se edita desde el panel (Pages CMS); este archivo no hace falta tocarlo. */
(function () {
  'use strict';
  var D = document;
  function $(id) { return D.getElementById(id); }
  function txt(v) { return (v == null ? '' : String(v)).trim(); }
  function el(tag, cls, text) {
    var e = D.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function list(v) { return Array.isArray(v) ? v : []; }

  /* rutas de imágenes: acepta "/img/x.jpg", "img/x.jpg" o un link completo */
  function src(p) {
    p = txt(p);
    if (!p) return '';
    if (/^https?:\/\//i.test(p)) return p;
    return p.replace(/^\/+/, '');
  }

  /* links de video: YouTube y Vimeo se abren en el visor */
  function embed(url) {
    url = txt(url);
    var m;
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i))) {
      return { src: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0', vertical: /\/shorts\//i.test(url) };
    }
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([\da-f]+))?/i))) {
      var h = m[2] || ((url.match(/[?&]h=([\da-f]+)/i) || [])[1]);
      return { src: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1' + (h ? '&h=' + h : ''), vertical: false };
    }
    return null;
  }

  function waLink(n) {
    var d = txt(n).replace(/\D/g, '');
    if (!d) return '';
    if (d.indexOf('54') !== 0) {
      d = d.replace(/^0/, '');
      d = '549' + d;
    }
    return 'https://wa.me/' + d;
  }
  function igLink(v) {
    v = txt(v);
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v;
    return 'https://instagram.com/' + v.replace(/^@/, '').replace(/^(www\.)?instagram\.com\//i, '');
  }
  function mailto(email, subject) {
    return 'mailto:' + email + (subject ? '?subject=' + encodeURIComponent(subject) : '');
  }

  /* ---------- render ---------- */
  function render(c) {
    var nombre = txt(c.nombre), corto = txt(c.nombreCorto) || nombre.split(' ')[0];
    var hero = c.hero || {}, sobre = c.sobreMi || {}, ct = c.contacto || {};
    var email = txt(ct.email);

    if (corto) $('navName').textContent = corto;

    /* portada */
    $('heroIzq').textContent = txt(hero.etiquetaIzquierda);
    $('heroDer').textContent = txt(hero.etiquetaDerecha);
    var h1 = $('heroTitle'), i = 0;
    function word(w, italic) {
      var o = el('span', 'w'), s = el('span');
      o.style.setProperty('--i', i++);
      if (italic) s.appendChild(el('i', null, w)); else s.textContent = w;
      o.appendChild(s);
      return o;
    }
    txt(hero.titular).split(/\s+/).filter(Boolean).forEach(function (w, k) {
      if (k) h1.appendChild(D.createTextNode(' '));
      h1.appendChild(word(w, false));
    });
    var dest = txt(hero.titularDestacado).split(/\s+/).filter(Boolean);
    if (dest.length && h1.childNodes.length) h1.appendChild(el('br'));
    dest.forEach(function (w, k) {
      if (k) h1.appendChild(D.createTextNode(' '));
      h1.appendChild(word(w, true));
    });
    $('heroSub').textContent = txt(hero.subtitulo);
    $('heroSub').hidden = !txt(hero.subtitulo);

    /* cinta */
    var serv = list(c.servicios).map(txt).filter(Boolean);
    if (serv.length) {
      var once = serv.map(function (s) { return s.toUpperCase(); }).join(' ✦ ') + ' ✦ ';
      $('tape').firstChild.textContent = once + once + once + once;
    } else $('tape').hidden = true;

    /* sobre mí */
    var foto = src(sobre.foto);
    if (foto) {
      var img = el('img');
      img.src = foto; img.alt = nombre ? 'Foto de ' + nombre : 'Foto';
      img.loading = 'lazy'; img.decoding = 'async';
      img.onerror = function () { $('photo').hidden = true; };
      $('photo').appendChild(img);
      $('photo').hidden = false;
    }
    $('aboutLead').textContent = txt(sobre.frase);
    $('aboutLead').hidden = !txt(sobre.frase);
    var at = $('aboutText');
    txt(sobre.texto).split(/\n\s*\n/).map(txt).filter(Boolean).forEach(function (p) { at.appendChild(el('p', null, p)); });
    if (!foto && !txt(sobre.frase) && !at.childNodes.length) $('yo').hidden = true;

    /* proyectos */
    var rows = $('rows'), n = 0;
    list(c.proyectos).forEach(function (p) {
      p = p || {};
      var t = txt(p.titulo);
      if (!t) return;
      n++;
      var g = 't' + (((n - 1) % 4) + 1), thumb = src(p.miniatura), link = txt(p.link);
      var a = el('a', 'row');
      a.dataset.t = g;
      if (thumb) a.dataset.img = thumb;
      a.appendChild(el('span', 'mono', (n < 10 ? '0' : '') + n));
      a.appendChild(el('h3', 'serif', t));
      var meta = el('span', 'meta mono', [txt(p.tipo), txt(p.anio)].filter(Boolean).join(' · ') + ' ');
      meta.appendChild(el('span', 'arrow', '↗'));
      a.appendChild(meta);
      var th = el('div', 'thumb ' + g);
      if (thumb) th.style.backgroundImage = 'url("' + thumb.replace(/"/g, '%22') + '")';
      a.appendChild(th);
      if (link) {
        a.href = link;
        var em = embed(link);
        if (em) a.addEventListener('click', function (e) { e.preventDefault(); openVideo(em); });
        else { a.target = '_blank'; a.rel = 'noopener'; }
      }
      rows.appendChild(a);
    });
    $('trabajo').hidden = !n;

    /* planes */
    var plans = $('plans'), np = 0;
    list(c.planes).forEach(function (p) {
      p = p || {};
      var nom = txt(p.nombre);
      if (!nom) return;
      np++;
      var d = el('div', 'plan' + (p.destacado ? ' pop' : ''));
      if (p.destacado && txt(p.insignia)) d.appendChild(el('span', 'badge', txt(p.insignia)));
      d.appendChild(el('span', 'mono', txt(p.etiqueta)));
      d.appendChild(el('h3', 'serif', nom));
      d.appendChild(el('div', 'price serif', txt(p.precio) || 'A consultar'));
      d.appendChild(el('span', 'mono', txt(p.unidad)));
      var ul = el('ul');
      list(p.incluye).map(txt).filter(Boolean).forEach(function (li) { ul.appendChild(el('li', null, li)); });
      d.appendChild(ul);
      var b = el('a', p.destacado ? 'btn' : 'btn ghost', txt(p.textoBoton) || 'Elegir ' + nom);
      var wap = waLink(ct.whatsapp);
      if (wap) {
        b.href = wap + '?text=' + encodeURIComponent('Hola ' + (corto || '') + ', me interesa el plan ' + nom + '.');
        b.target = '_blank'; b.rel = 'noopener';
      } else b.href = '#contacto';
      d.appendChild(b);
      plans.appendChild(d);
    });
    $('planes').hidden = !np;
    $('planesNota').textContent = txt(c.planesNota);
    $('planesNota').hidden = !txt(c.planesNota);

    /* proceso */
    var st = $('steps'), ns = 0;
    list(c.proceso).forEach(function (p) {
      p = p || {};
      if (!txt(p.titulo)) return;
      ns++;
      var d = el('div', 'step');
      d.appendChild(el('span', 'mono', 'Paso ' + ns));
      d.appendChild(el('h4', 'serif', txt(p.titulo)));
      if (txt(p.texto)) d.appendChild(el('p', null, txt(p.texto)));
      st.appendChild(d);
    });
    $('proceso').hidden = !ns;

    /* faq */
    var fq = $('faqList'), nf = 0;
    list(c.faq).forEach(function (p) {
      p = p || {};
      if (!txt(p.pregunta)) return;
      nf++;
      var d = el('details');
      d.appendChild(el('summary', 'serif', txt(p.pregunta)));
      if (txt(p.respuesta)) d.appendChild(el('p', null, txt(p.respuesta)));
      fq.appendChild(d);
    });
    $('faq').hidden = !nf;

    /* contacto */
    var big = $('bigMail'), links = $('links');
    if (email) {
      big.href = mailto(email);
      var m = el('a', null, email); m.href = mailto(email); links.appendChild(m);
    }
    var ig = igLink(ct.instagram);
    if (ig) { var a1 = el('a', null, 'Instagram'); a1.href = ig; a1.target = '_blank'; a1.rel = 'noopener'; links.appendChild(a1); }
    var wa = waLink(ct.whatsapp);
    if (wa) { var a2 = el('a', null, 'WhatsApp'); a2.href = wa; a2.target = '_blank'; a2.rel = 'noopener'; links.appendChild(a2); }
    if (!email) big.href = wa || ig || '#top';
    $('copy').textContent = '© ' + new Date().getFullYear() + ' ' + (nombre || corto);

    /* SEO básico (la versión fija está en index.html) */
    if (nombre) D.title = nombre + ' · Editora de video';
    if (txt(c.descripcionSEO)) {
      var md = D.querySelector('meta[name="description"]');
      if (md) md.setAttribute('content', txt(c.descripcionSEO));
    }

    /* menú y numeración: solo lo que se ve */
    D.querySelectorAll('.nav nav a, .herocta a').forEach(function (a) {
      var s = D.querySelector(a.getAttribute('href'));
      a.hidden = !s || s.hidden;
    });
    var k = 0;
    D.querySelectorAll('section').forEach(function (s) {
      if (s.hidden) return;
      var lb = s.querySelector('.label span');
      if (lb) lb.textContent = (k < 10 ? '0' : '') + k;
      k++;
    });
  }

  /* ---------- visor de video ---------- */
  var modal = $('modal'), frame = $('modalFrame'), lastFocus = null;
  function openVideo(em) {
    lastFocus = D.activeElement;
    frame.src = em.src;
    modal.classList.toggle('v', !!em.vertical);
    modal.hidden = false;
    D.documentElement.style.overflow = 'hidden';
    $('modalClose').focus();
  }
  function closeVideo() {
    if (modal.hidden) return;
    modal.hidden = true;
    frame.src = 'about:blank';
    D.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  $('modalClose').addEventListener('click', closeVideo);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeVideo(); });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeVideo(); });

  /* ---------- comportamiento del diseño original ---------- */
  function behaviors() {
    var tc = $('tc'), pr = $('prog'), st = $('steps');
    function p(n) { return String(n).padStart(2, '0'); }
    var f = 0; setInterval(function () { f++; tc.textContent = '00:00:' + p(Math.floor(f / 24) % 60) + ':' + p(f % 24); }, 41);
    function scr() {
      var h = D.documentElement, m = h.scrollHeight - innerHeight;
      pr.style.width = (m > 0 ? Math.min(100, scrollY / m * 100) : 0) + '%';
      var r = st.getBoundingClientRect(), v = r.height ? (innerHeight * .65 - r.top) / r.height : 0;
      st.style.setProperty('--fill', Math.max(0, Math.min(1, v)) * 100 + '%');
    }
    addEventListener('scroll', scr, { passive: true }); addEventListener('resize', scr); scr();
    var stg = $('stage');
    stg.addEventListener('pointermove', function (e) { var b = stg.getBoundingClientRect(); stg.style.setProperty('--mx', (e.clientX - b.left) + 'px'); stg.style.setProperty('--my', (e.clientY - b.top) + 'px'); });
    var els = D.querySelectorAll('.rv');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }); }, { threshold: .08 });
      els.forEach(function (e) { io.observe(e); });
    } else { els.forEach(function (e) { e.classList.add('show'); }); }
    var fl = $('float');
    D.querySelectorAll('.row').forEach(function (r) {
      r.addEventListener('mouseenter', function () {
        fl.style.backgroundImage = r.dataset.img ? 'url("' + r.dataset.img.replace(/"/g, '%22') + '")' : '';
        fl.className = 'on ' + r.dataset.t;
      });
      r.addEventListener('mouseleave', function () { fl.className = ''; });
      r.addEventListener('mousemove', function (e) { fl.style.left = (e.clientX + 24) + 'px'; fl.style.top = (e.clientY - 70) + 'px'; });
    });
    D.querySelectorAll('.plan').forEach(function (c) {
      c.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; c.style.transform = 'perspective(900px) rotateY(' + x * 6 + 'deg) rotateX(' + (-y * 6) + 'deg) translateY(-4px)'; });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
  }

  fetch('content/site.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(render)
    .catch(function (e) { console.warn('No se pudo cargar content/site.json:', e); })
    .then(behaviors);
})();
