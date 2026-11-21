/* VISINA HERO SEKCIJE NA DODIR UREĐAJIMA: Chrome na telefonu/tabletu sakrije traku sa adresom (ili donju traku) na prvi skrol,
   pa se visina prozora poveća i hero bi se "razvukao" sa svim talasima. Zato se visina izmeri jednom pri učitavanju
   i menja se samo kad se promeni širina (rotacija ekrana, promena veličine prozora). Na mišu/laptopu ostaje 100vh. */
(function(){
  if (!window.matchMedia('(pointer: coarse)').matches) return;
  var root = document.documentElement, lastW = 0;
  function pin(){
    var w = window.innerWidth;
    if (w === lastW) return;                 /* promena samo visine (traka se sakrila/pokazala) se ignoriše */
    lastW = w;
    root.style.setProperty('--hh', window.innerHeight + 'px');
  }
  pin();
  window.addEventListener('resize', pin);
  window.addEventListener('orientationchange', function(){ lastW = 0; setTimeout(pin, 300); });
})();

/*
  GALERIJA: ovde dodaješ slike, koliko god ih ima.
  src = putanja do slike (npr. "assets/galerija/01.jpg"), alt = kratak opis.
  Prvih 5 se prikazuju u mreži na računaru, sve ostale se vide u lightbox-u.
  Dok je src prazan, prikazuje se placeholder.
*/
var GALLERY = [
  { src: "assets/galerija/12.jpg", alt: "Uvodna reč na Investicionoj akademiji" },
  { src: "assets/galerija/01.jpg", alt: "Naša delegacija kao gost na konferenciji Vlade Đukanovića" },
  { src: "assets/galerija/03.jpg", alt: "Pokloni naših sponzora za pobednike takmičenja na Investicionoj akademiji" },
  { src: "assets/galerija/04.jpg", alt: "Atmosfera pred početak Investicione akademije" },
  { src: "assets/galerija/05.jpg", alt: "Pokloni za naše goste iz Eclectica Capitala, Nikolu Stakića i Ognjena Kapora" },
  { src: "assets/galerija/02.jpg", alt: "Predavanje osnivača Ličnih finansija Đorđa Ostojića na Investicionoj akademiji" },
  { src: "assets/galerija/06.jpg", alt: "Naš gost iznenađenja Ilija Protić, CFA" },
  { src: "assets/galerija/07.jpg", alt: "Naš predsednik u poseti Njujorku" },
  { src: "assets/galerija/08.jpg", alt: "Atmosfera na Investicionoj akademiji" },
  { src: "assets/galerija/09.jpg", alt: "Osveženje za učesnike Investicione akademije" },
  { src: "assets/galerija/10.jpg", alt: "Svečano zatvaranje Investicione akademije" },
  { src: "assets/galerija/11.jpg", alt: "Registracija učesnika Investicione akademije" }
];

(function(){
  /* Premium Scroll Reveal animacije */
  document.addEventListener("DOMContentLoaded", function() {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function(el) { observer.observe(el); });
  });

  /* Project Tabs */
  var tabs = document.querySelectorAll('.tabs button');
  var panes = document.querySelectorAll('.tab-pane');
  tabs.forEach(function(b, i) {
    b.addEventListener('click', function() {
      tabs.forEach(function(x) { x.setAttribute('aria-selected', x === b); });
      panes.forEach(function(p, j) { p.classList.toggle('active', i === j); });
    });
  });

  /* FAQ */
  var Q=[
    ["Da li mi treba predznanje?","Nije neophodno. Akademija je dizajnirana tako da te vodi od osnovnih finansijskih pojmova do naprednog modelovanja."],
    ["Da li je klub samo za studente FON-a?","Klub je primarno fokusiran na studente FON-a, ali su naši otvoreni događaji dostupni svima koji žele da uče."],
    ["Koliko članova primate?","Broj članova nije ograničen, uvek smo otvoreni za motivisane ljude koji žele da se posvete usavršavanju."],
    ["Koliko često se prijavljuje?","Selekcija se održava jednom godišnje, na početku jesenjeg semestra."],
    ["Da li se ulaže pravi novac?","Ne. Tokom takmičenja koristimo virtuelne portfolije (paper trading) kako bismo testirali strategije bez rizika."]
  ];
  var qa = document.getElementById('qa');
  qa.innerHTML = Q.map(function(q){
    return '<div class="q"><div class="q-head"><div class="t">'+q[0]+'</div><button aria-expanded="false" aria-label="Otvori odgovor"></button></div><div class="a-wrap"><div class="a"><p>'+q[1]+'</p></div></div></div>';
  }).join('');
  qa.querySelectorAll('.q').forEach(function(q){
    q.querySelector('.q-head').addEventListener('click', function(){
      var o = q.classList.toggle('open');
      q.querySelector('button').setAttribute('aria-expanded', o);
    });
  });

  /* ===== GALERIJA ===== */
  var gal = document.getElementById('gal');
  var N = GALLERY.length;
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]}); }
  /* Fotografije dolaze u tri formata (AVIF, WebP, JPEG) i dve širine; pregledač sam bira najbolju kombinaciju */
  function optBase(src){ return src.replace('assets/galerija/', 'assets/opt/galerija/').replace(/\.jpg$/, ''); }
  function picture(item, sizes, lazy, alt){
    var base = optBase(item.src);
    function ss(ext){ return base+'-640.'+ext+' 640w, '+base+'-1280.'+ext+' 1280w'; }
    return '<picture><source type="image/avif" srcset="'+ss('avif')+'" sizes="'+sizes+'"><source type="image/webp" srcset="'+ss('webp')+'" sizes="'+sizes+'">'
      + '<img src="'+esc(item.src)+'" alt="'+esc(alt)+'" decoding="async"'+(lazy?' loading="lazy"':'')+'></picture>';
  }
  function media(item, lazy){
    return item.src
      ? picture(item, '(max-width: 700px) 300px, 600px', lazy, item.alt)
      : '<div class="ph">'+esc(item.alt)+'</div>';
  }
  var zoomIc = '<span class="gal-zoom" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5"/></svg></span>';
  gal.innerHTML = GALLERY.map(function(item, i){
    var more = (i === 4 && N > 5) ? '<span class="gal-more">+'+(N-5)+'<small>fotografija</small></span>' : '';
    return '<figure class="reveal"><button class="gal-open" type="button" data-i="'+i+'" aria-label="Otvori fotografiju: '+esc(item.alt)+'">'+media(item, true)+more+zoomIc+'</button></figure>';
  }).join('');

  /* Mobilni slider: progres + strelice */
  var ctrl = document.getElementById('gal-ctrl');
  var bar = ctrl.querySelector('.gc-bar span'), cnt = ctrl.querySelector('.gc-count');
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function step(){ var f = gal.children[0]; return f ? f.getBoundingClientRect().width + 12 : 0; }
  function curIdx(){
    var max = gal.scrollWidth - gal.clientWidth;
    if (gal.scrollLeft >= max - 4) return N - 1;
    var s = step(); return s ? Math.round(gal.scrollLeft / s) : 0;
  }
  var ticking = false;
  function updateSlider(){
    ticking = false;
    var i = curIdx();
    cnt.textContent = pad(i + 1) + ' / ' + pad(N);
    bar.style.width = ((i + 1) / N * 100) + '%';
  }
  gal.addEventListener('scroll', function(){ if(!ticking){ ticking = true; requestAnimationFrame(updateSlider); } }, { passive: true });
  ctrl.querySelectorAll('.gc-btn').forEach(function(b){
    b.addEventListener('click', function(){ var t = Math.max(0, Math.min(N - 1, curIdx() + Number(b.dataset.dir))); gal.scrollTo({ left: t * step(), behavior: 'smooth' }); });
  });
  updateSlider();

  /* Lightbox */
  var lb = document.getElementById('lb'), fig = lb.querySelector('.lb-fig'), cap = lb.querySelector('.lb-cap'),
      count = lb.querySelector('.lb-count'), thumbs = lb.querySelector('.lb-thumbs'), closeBtn = lb.querySelector('.lb-close');
  var cur = 0, lastFocus = null;
  function thumbSrc(s){ return s.replace('assets/galerija/', 'assets/galerija/mala/'); }   /* mala sličica (240 px) umesto pune fotografije */
  thumbs.innerHTML = GALLERY.map(function(item, i){
    return '<button type="button" data-i="'+i+'" aria-label="Fotografija '+(i+1)+'">'+(item.src ? '<img src="'+esc(thumbSrc(item.src))+'" alt="" loading="lazy" decoding="async">' : '<div class="ph">'+(i+1)+'</div>')+'</button>';
  }).join('');
  var thumbBtns = thumbs.querySelectorAll('button');

  /* Velike fotografije: zadržavaju se učitane i dekodirane unapred, pa promena slike ne čeka dekodiranje */
  var pre = {};
  function preload(k){
    k = (k + N) % N; var it = GALLERY[k];
    if (!it.src) return null;
    if (!pre[k]) {
      var holder = document.createElement('div');
      holder.innerHTML = picture(it, '100vw', false, it.alt);
      pre[k] = holder.firstChild;
      var im = pre[k].querySelector('img');
      if (im.decode) im.decode().catch(function(){});
    }
    return pre[k];
  }
  var token = 0;
  function show(i){
    cur = (i + N) % N;
    var item = GALLERY[cur], my = ++token;
    /* natpis, brojač i sličice se menjaju odmah, bez čekanja slike */
    cap.textContent = item.alt;
    count.innerHTML = '<b>' + pad(cur + 1) + '</b> / ' + pad(N);
    thumbBtns.forEach(function(t, j){ t.setAttribute('aria-current', j === cur); });
    var tb = thumbBtns[cur];
    /* Traka sa sličicama se ne centrira: pomera se samo ako je aktivna sličica potpuno van vidokruga */
    var vl = thumbs.scrollLeft, vr = vl + thumbs.clientWidth, tl = tb.offsetLeft, tr = tl + tb.offsetWidth;
    if (tl < vl) thumbs.scrollTo({ left: tl - 4, behavior: 'smooth' });
    else if (tr > vr) thumbs.scrollTo({ left: tr - thumbs.clientWidth + 4, behavior: 'smooth' });
    var im = null;
    function swap(){
      if (my !== token) return;                       /* u međuvremenu je izabrana druga slika */
      if (im) { im.removeAttribute('style'); fig.replaceChildren(im); }   /* ista, već dekodirana slika */
      else fig.innerHTML = media(item, false);
    }
    im = item.src ? preload(cur) : null;
    var pimg = im && im.querySelector('img');
    if (pimg && !(pimg.complete && pimg.naturalWidth)) { fig.innerHTML = ''; }   /* nova slika još nije stigla: prikaži praznu pozornicu umesto stare */
    if (pimg && pimg.decode) pimg.decode().then(swap, swap); else swap();
    [cur + 1, cur - 1, cur + 2].forEach(preload);
  }
  function open(i){
    lastFocus = document.activeElement;
    show(i);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(function(){ closeBtn.focus(); }, 50);
  }
  function close(){
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  gal.addEventListener('click', function(e){
    var b = e.target.closest('.gal-open'); if (!b) return;
    open(Number(b.dataset.i));
  });
  thumbs.addEventListener('click', function(e){
    var b = e.target.closest('button'); if (b) show(Number(b.dataset.i));
  });
  lb.querySelector('.lb-prev').addEventListener('click', function(){ show(cur - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function(){ show(cur + 1); });
  closeBtn.addEventListener('click', close);
  /* Lightbox se zatvara samo dugmetom X (ne klikom pored slike, ne tasterom Esc) */
  document.addEventListener('keydown', function(e){
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'Tab') {
      var f = lb.querySelectorAll('button'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  /* Povlačenje slike prstom ili mišem: prati prst 1:1, a puštanje nastavlja brzinom prsta.
     Mesto gde slika staje računa se iz brzine (kao skrol), na krajevima se otpor povećava (rubber-band). */
  var drag = null, reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function rubber(d, dim){ var c = 0.55; return (d < 0 ? -1 : 1) * (Math.abs(d) * dim * c) / (dim + c * Math.abs(d)); }
  function project(v){ return (v / 1000) * 0.998 / (1 - 0.998); }   /* v u px/s */
  fig.addEventListener('pointerdown', function(e){
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    var el = fig.firstElementChild; if (!el) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, el: el, locked: false, dx: 0, pts: [[e.timeStamp, e.clientX]] };
  });
  fig.addEventListener('pointermove', function(e){
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.locked) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;          /* prag pre nego što se odluči pravac */
      if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
      drag.locked = true; fig.setPointerCapture(e.pointerId);
      drag.el.style.animation = 'none'; drag.el.style.transition = 'none';
      drag.x = e.clientX; dx = 0;                                  /* bez skoka: prati od mesta gde je prst krenuo da vuče */
    }
    drag.dx = dx;
    var w = fig.clientWidth || 1;
    var out = rubber(dx, w) , shown = (dx > 0 && cur === 0) || (dx < 0 && cur === N - 1) ? out : dx;
    drag.el.style.transform = 'translate3d(' + shown + 'px,0,0)';
    drag.pts.push([e.timeStamp, e.clientX]); if (drag.pts.length > 6) drag.pts.shift();
  });
  function endDrag(e){
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    if (!d.locked) return;
    var first = d.pts[0], last = d.pts[d.pts.length - 1], dt = Math.max(last[0] - first[0], 1);
    var v = (last[1] - first[1]) / dt * 1000;
    var w = fig.clientWidth || 1, end = d.dx + project(v);
    var dir = end < -w * 0.25 ? 1 : end > w * 0.25 ? -1 : 0;
    var atEdge = (dir === -1 && cur === 0) || (dir === 1 && cur === N - 1);
    if (!dir || atEdge || reduceMotion.matches) {
      d.el.style.transition = reduceMotion.matches ? 'none' : 'transform .5s var(--ease)';
      d.el.style.transform = '';
      if (dir && !atEdge) show(cur + dir);
      return;
    }
    d.el.style.transition = 'transform .28s var(--ease), opacity .28s var(--ease)';
    d.el.style.transform = 'translate3d(' + (-dir * w * 0.6) + 'px,0,0)'; d.el.style.opacity = '0';
    setTimeout(function(){ show(cur + dir); }, 220);
  }
  fig.addEventListener('pointerup', endDrag);
  fig.addEventListener('pointercancel', endDrag);
})();

/* PROCES: linija se crta kroz centre koraka (racuna se iz stvarnih pozicija) */
(function(){
  var stage = document.getElementById('stage'), svg = document.getElementById('curve');
  if (!stage || !svg) return;
  var glow = svg.querySelector('.glow'), line = svg.querySelector('.line'), grad = svg.querySelector('#curveGrad');
  var nodes = stage.querySelectorAll('.step .nd');
  var mq = window.matchMedia('(max-width: 960px)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var played = false;

  function f(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }
  function build(P){
    var d = 'M' + f(P[0]);
    for (var i = 0; i < P.length - 1; i++) {
      var p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      var c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ' C' + f(c1) + ' ' + f(c2) + ' ' + f(p2);
    }
    return d;
  }
  function draw(){
    if (mq.matches) return;
    var r = stage.getBoundingClientRect();
    var vw = document.documentElement.clientWidth;
    var pts = Array.prototype.map.call(nodes, function(n){
      var b = n.getBoundingClientRect();
      return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2];
    });
    var last = pts[pts.length - 1];
    var x0 = -r.left - 20, x1 = vw - r.left + 20;
    var P = [[x0, pts[0][1] + 120]].concat(pts, [[x1, last[1] - 70]]);
    var d = build(P);
    svg.setAttribute('viewBox', '0 0 ' + r.width.toFixed(1) + ' ' + r.height.toFixed(1));
    glow.setAttribute('d', d); line.setAttribute('d', d);
    grad.setAttribute('x1', x0); grad.setAttribute('x2', x1);
    if (!played && !reduce) {
      var len = line.getTotalLength();
      [line, glow].forEach(function(p){ p.style.transition = 'none'; p.style.strokeDasharray = len; p.style.strokeDashoffset = len; });
    }
  }
  function play(){
    if (played) return; played = true;
    stage.classList.add('drawn');
    if (reduce || mq.matches) { [line, glow].forEach(function(p){ p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; }); return; }
    line.getBoundingClientRect();
    [line, glow].forEach(function(p){
      p.style.transition = 'stroke-dashoffset 2.4s cubic-bezier(.65,0,.35,1) .2s';
      p.style.strokeDashoffset = 0;
    });
    line.addEventListener('transitionend', function(){
      [line, glow].forEach(function(p){ p.style.transition = ''; p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; });
    }, { once: true });
  }

  var raf = 0;
  function schedule(){ cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
  draw();
  window.addEventListener('load', schedule);
  window.addEventListener('resize', schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(stage);

  new IntersectionObserver(function(entries, obs){
    entries.forEach(function(e){ if (e.isIntersecting) { setTimeout(play, 250); obs.disconnect(); } });
  }, { threshold: 0.35 }).observe(stage);
})();

/* MOBILNI MENI: ekran potamni (fade), burger se pretvara u X na istom mestu */
(function(){
  var mm = document.getElementById('mmenu'); if (!mm) return;
  var openers = document.querySelectorAll('.burger[aria-controls="mmenu"]'), closeBtn = mm.querySelector('.mm-close'), last = null;
  function place(btn){
    var r = btn.getBoundingClientRect();
    closeBtn.style.left = r.left + 'px'; closeBtn.style.top = r.top + 'px';
    closeBtn.style.width = r.width + 'px'; closeBtn.style.height = r.height + 'px';
  }
  function open(btn){
    last = btn; place(btn);
    closeBtn.classList.remove('x');
    mm.classList.add('open'); mm.inert = false; mm.setAttribute('aria-hidden', 'false');
    openers.forEach(function(b){ b.setAttribute('aria-expanded', 'true'); });
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ closeBtn.classList.add('x'); }); });
    setTimeout(function(){ closeBtn.focus({ preventScroll: true }); }, 300);
  }
  function close(){
    if (!mm.classList.contains('open')) return;
    closeBtn.classList.remove('x');
    mm.classList.remove('open'); mm.inert = true; mm.setAttribute('aria-hidden', 'true');
    openers.forEach(function(b){ b.setAttribute('aria-expanded', 'false'); });
    document.documentElement.style.overflow = '';
    if (last) last.focus({ preventScroll: true });
  }
  openers.forEach(function(b){ b.addEventListener('click', function(){ open(b); }); });
  closeBtn.addEventListener('click', close);
  /* Linkovi iz menija: meni se prvo zatvori (skine se zaključan skrol), pa tek onda skrolujemo do sekcije (vidi goTo dole) */
  mm.addEventListener('click', function(e){
    var a = e.target.closest('a'), href = a && a.getAttribute('href');
    if (href && href.charAt(0) === '#' && href.length > 1 && document.getElementById(decodeURIComponent(href.slice(1)))) {
      e.preventDefault(); e.stopPropagation();
      var hash = href; last = null; close();
      requestAnimationFrame(function(){ window.__goTo(hash); });
      return;
    }
    if (a || e.target === mm) close();
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
  window.addEventListener('resize', function(){ if (mm.classList.contains('open') && last) place(last); });
  window.matchMedia('(min-width: 961px)').addEventListener('change', function(e){ if (e.matches) close(); });
})();

/* STICKY NAVBAR: radi tek kad se prođe hero. Skrol gore = pojavi se, skrol dole = nestane */
(function(){
  var bar = document.getElementById('topbar'), hero = document.querySelector('.hero');
  if (!bar || !hero) return;
  var lastY = window.scrollY, shown = false, ticking = false;
  var upAcc = 0;
  function set(v){
    if (v === shown) return;
    shown = v;
    bar.classList.toggle('show', v);
    bar.inert = !v;
  }
  function update(){
    ticking = false;
    var y = window.scrollY, end = hero.offsetHeight - 80, d = y - lastY;
    if (y < end) {
      /* Kad je hero navbar već vidljiv (vrh stranice, uključujući "gumicu" na iOS-u),
         fiksni navbar se sakriva odmah, bez animacije, da se nikad ne vide dva headera */
      if (y < 140) bar.classList.add('instant');
      set(false); upAcc = 0;
    } else if (d > 0) { if (d > 4) set(false); upAcc = 0; }
    else if (d < 0) {
      /* pojavljuje se tek posle ~60px skrola nagore, da sitno drhtanje pri brzom skrolu ne otkriva header */
      upAcc += -d;
      if (upAcc > 60) { bar.classList.remove('instant'); set(true); }
    }
    lastY = y;
  }
  window.addEventListener('scroll', function(){ if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

/* HERO: crtanje linija i ulazak teksta */
(function(){
  var svg=document.getElementById('hero-svg'); if(!svg) return;
  var paths=Array.prototype.slice.call(svg.querySelectorAll('path'));
  var h1=document.querySelector('.hero h1'), lead=document.querySelector('.hero .lead');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var DURATION=4000, STAGGER=20;
  var IDLE_MS=5000, IDLE_PHASE=220;
  /* Na telefonu (do 600px) desktop linije se ne animiraju: tamo radi poseban, lak SVG (.waves-m) preko CSS-a */
  var phone=window.matchMedia('(max-width: 600px)'), started=false;

  var idles=[], heroOn=true, moving=false, moveT=0;
  function syncIdle(){
    var run = heroOn && !moving && !document.hidden;
    idles.forEach(function(a){ if (run) a.play(); else a.pause(); });
  }
  /* Plutanje linija se pauzira dok hero nije na ekranu i dok traje skrol, da skrol ostane gladak */
  if ('IntersectionObserver' in window) new IntersectionObserver(function(en){ heroOn = en[0].isIntersecting; syncIdle(); }).observe(document.querySelector('.hero'));
  window.addEventListener('scroll', function(){ moving = true; if (moveT) clearTimeout(moveT); syncIdle(); moveT = setTimeout(function(){ moving = false; syncIdle(); }, 160); }, { passive: true });
  document.addEventListener('visibilitychange', syncIdle);
  /* Hero animacija (grafička kartica, jeftina):
     1) Plutanje: ceo sloj linija se pomera kao jedna celina kroz dva spora nezavisna pokreta (mali pomak gore-dole i blago naginjanje), bez povećavanja.
     2) Signal: svetlosni talas prelazi preko linija sleva nadesno, kao tick koji prolazi kroz grafikon. Svetle kopije linija
        vide se samo kroz traku koja klizi (maska se pomera zajedno sa trakom, a unutrašnji sloj se pomera suprotno, pa linije
        ostaju na mestu). Sve ide preko translate/rotate/scale, bez ponovnog crtanja. */
  function drift(el, up, tilt, grow){
    var o = {direction:'alternate', iterations:Infinity, easing:'ease-in-out'};
    try {
      idles.push(el.animate([{translate:'0 0'},{translate:'0 -'+up+'px'}], Object.assign({duration:6000}, o)));
      idles.push(el.animate([{rotate:'0deg'},{rotate:tilt+'deg'}], Object.assign({duration:9000}, o)));
      if (grow) idles.push(el.animate([{scale:'1'},{scale:String(1+grow)}], Object.assign({duration:12000}, o)));   /* grow=0: bez "disanja", sloj se ne povećava */
    } catch (e) { /* stariji pregledač bez ovih svojstava: linije miruju */ }
    syncIdle();
  }
  function signal(rig, sources){
    var outer=document.createElement('div'), inner=document.createElement('div');
    outer.className='sweep'; inner.className='sweep-in'; outer.setAttribute('aria-hidden','true');
    sources.forEach(function(s){
      var c=s.cloneNode(true); c.removeAttribute('id');
      var m=c.querySelector('mask'); if(m) m.remove();
      c.querySelectorAll('path').forEach(function(pp){ pp.style.strokeDasharray='none'; pp.style.strokeDashoffset='0'; });
      inner.appendChild(c);
    });
    outer.appendChild(inner); rig.appendChild(outer);
    /* procenti se računaju od sopstvene širine elementa, pa radi na svakoj veličini ekrana bez preračunavanja */
    var ease='cubic-bezier(.45,0,.25,1)', o={duration:10000, iterations:Infinity};
    try {
      idles.push(outer.animate([{translate:'-100% 0', easing:ease},{translate:'350% 0', offset:.5},{translate:'350% 0'}], o));
      idles.push(inner.animate([{translate:'40% 0', easing:ease},{translate:'-140% 0', offset:.5},{translate:'-140% 0'}], o));
    } catch (e) { outer.remove(); }
    syncIdle();
  }
  function startDesktop(){
    if(started || phone.matches) return; started=true;
    var drawn=[];
    paths.forEach(function(p,i){
      var len=p.getTotalLength();
      p.style.strokeDasharray=len+' '+len;
      p.style.strokeDashoffset=-len;
      var draw=p.animate([{strokeDashoffset:-len},{strokeDashoffset:0}],
        {duration:reduce?0:DURATION,delay:reduce?0:STAGGER*i,easing:'linear',fill:'forwards'});
      drawn.push(draw.finished);
    });
    if(!reduce) Promise.all(drawn).then(function(){
      var rig=document.createElement('div'); rig.className='waves-rig'; rig.setAttribute('aria-hidden','true');
      svg.parentNode.insertBefore(rig, svg); rig.appendChild(svg);
      signal(rig, [svg]); drift(rig, 15, 0.6, 0);
    });
  }
  startDesktop();
  if(phone.addEventListener) phone.addEventListener('change', startDesktop);

  /* Telefon: isto, malo blaže, na celom sloju lakih linija */
  if(!reduce && phone.matches){ setTimeout(function(){ var w=document.querySelector('.waves-m'); if(!w) return; signal(w, [].slice.call(w.querySelectorAll('.wm'))); drift(w, 9, 0.5, 0); }, 4200); }

  function show(){ setTimeout(function(){h1&&h1.classList.add('show')},100);
                   setTimeout(function(){lead&&lead.classList.add('show')},3000); }
  if(document.readyState==='complete') show(); else window.addEventListener('load',show);
})();

/* EDUKACIJA: korica se otvara dok se skroluje, knjiga se blago naginje za mišem */
(function(){
  var st=document.getElementById('book'); if(!st) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { st.style.setProperty('--p', 1); return; }
  var cur=0, tgt=0, rx=0, ry=0, trx=0, tRy=0, raf=0;
  function target(){
    var r=st.getBoundingClientRect(), vh=window.innerHeight;
    var c=r.top + r.height/2; var t=(vh*.64 - c)/(vh*.26); t=Math.max(0, Math.min(1, t));
    if (window.scrollY + vh >= document.documentElement.scrollHeight - 4) t=1; /* dno stranice: knjiga uvek otvorena */
    tgt=t*t*(3-2*t);
  }
  function tick(){
    cur+=(tgt-cur)*.09; rx+=(trx-rx)*.1; ry+=(tRy-ry)*.1;
    st.style.setProperty('--p', cur.toFixed(4));
    st.style.setProperty('--rx', rx.toFixed(2)+'deg');
    st.style.setProperty('--ry', ry.toFixed(2)+'deg');
    if (Math.abs(tgt-cur)>.0008 || Math.abs(trx-rx)>.01 || Math.abs(tRy-ry)>.01) raf=requestAnimationFrame(tick); else raf=0;
  }
  function kick(){ if(!raf) raf=requestAnimationFrame(tick); }
  window.addEventListener('scroll', function(){ target(); kick(); }, { passive: true });
  window.addEventListener('resize', function(){ target(); kick(); });
  if (window.matchMedia('(hover: hover)').matches) {
    st.addEventListener('pointermove', function(e){
      var r=st.getBoundingClientRect();
      tRy=((e.clientX-r.left)/r.width-.5)*10; trx=-((e.clientY-r.top)/r.height-.5)*8; kick();
    });
    st.addEventListener('pointerleave', function(){ trx=0; tRy=0; kick(); });
  }
  target(); kick();
})();

/* SKROL DO SEKCIJA: svi linkovi tipa href="#sekcija" skroluju preko JS-a.
   Radi isto i lokalno i na domenu (hosting koji ubacuje <base>, iframe, zaključan skrol posle menija...) */
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Glatki skrol koji ponovo računa cilj u svakom kadru. Pregledač ciljnu poziciju računa samo jednom,
     pa ako se visina stranice promeni dok traje skrol (slike se učitavaju, traka sa adresom na telefonu
     se skuplja), stane malo iznad cilja. Ovde se cilj proverava stalno i na kraju se još dopravi. */
  var glideId = 0;
  function glide(getY, done){
    var id = ++glideId;
    userScrolled = true; /* korisnik je sam pokrenuo skrol: početno vraćanje na vrh više ne sme da ga prekine */
    var from = window.pageYOffset, t0 = performance.now();
    var dist = Math.abs(getY() - from);
    var dur = reduce ? 0 : Math.max(450, Math.min(1100, 350 + dist * 0.12));
    function stop(){ glideId++; ['wheel','touchstart','keydown','mousedown'].forEach(function(t){ window.removeEventListener(t, stop); }); }
    ['wheel','touchstart','keydown','mousedown'].forEach(function(t){ window.addEventListener(t, stop, { passive: true, once: true }); });
    var settle = 0, tEnd = 0;
    function frame(now){
      if (id !== glideId) return;
      var p = dur ? Math.min(1, (now - t0) / dur) : 1;
      var e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      var target = getY();
      window.scrollTo({ top: from + (target - from) * e, behavior: 'instant' });
      if (p < 1) { requestAnimationFrame(frame); return; }
      /* dolazak: proveravamo da cilj ostane na mestu (stranica još raste dok se slike učitavaju), najduže 6 s */
      if (!tEnd) tEnd = now;
      settle = Math.abs(window.pageYOffset - target) <= 1 ? settle + 1 : 0;
      if ((settle < 20 || document.readyState !== 'complete') && now - tEnd < 12000) { requestAnimationFrame(frame); return; }
      stop(); if (done) done();
    }
    requestAnimationFrame(frame);
  }
  function maxY(){ return Math.max(0, document.documentElement.scrollHeight - window.innerHeight); }
  function goTo(hash){
    /* logo (#top): uvek na sam vrh stranice, bez #top u adresi */
    if (hash === '#top') {
      glide(function(){ return 0; });
      try { history.replaceState(null, '', location.pathname + location.search); } catch (err) {}
      return true;
    }
    /* dugmad "Pridruži se": skrol do samog dna stranice, gde je forma za obaveštenje */
    if (hash === '#obavestenje') {
      var ft = document.querySelector('footer');
      glide(function(){
        var y = ft ? ft.getBoundingClientRect().bottom + window.pageYOffset - window.innerHeight : maxY();
        return Math.max(0, Math.min(maxY(), y));
      });
      return true;
    }
    var el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return false;
    glide(function(){ return Math.max(0, Math.min(maxY(), el.getBoundingClientRect().top + window.pageYOffset)); });
    try { history.pushState(null, '', hash); } catch (err) {}
    return true;
  }
  window.__goTo = goTo;
  document.addEventListener('click', function(e){
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a'); if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) !== '#' || href.length < 2) return;
    if (goTo(href)) e.preventDefault();
  });
  /* Učitavanje stranice: telefon ne sme da "zapamti" staru poziciju skrola,
     pa se stranica uvek otvara od vrha (sa navbarom). Izuzetak je link na konkretnu sekciju (#tim, #faq...). */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var h = location.hash;
  if (h === '#top') { try { history.replaceState(null, '', location.pathname + location.search); } catch (err) {} h = ''; }
  /* Posle učitavanja vraćamo skrol samo ako je korisnik još nije pomerio sam,
     inače bi stranica "skočila" na vrh dok neko već skroluje (kad se slike sporo učitavaju) */
  var userScrolled = false, loaded = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function(t){ window.addEventListener(t, function(){ userScrolled = true; }, { passive: true, once: true }); });
  /* svaki skrol posle "load" događaja je korisnikov (naš sopstveni se ne računa) */
  window.addEventListener('scroll', function(){ if (loaded) userScrolled = true; }, { passive: true });
  function initialScroll(){
    if (userScrolled) return;
    var el = h.length > 1 && document.getElementById(decodeURIComponent(h.slice(1)));
    window.scrollTo(0, el ? el.getBoundingClientRect().top + window.pageYOffset : 0);
  }
  if (h.length <= 1) window.scrollTo(0, 0);
  window.addEventListener('load', function(){ loaded = true; setTimeout(initialScroll, 60); });
  window.addEventListener('pageshow', function(e){ if (e.persisted && h.length <= 1) window.scrollTo(0, 0); });
})();


/* Rukovaoci koji su ranije bili upisani direktno u HTML (inline), premešteni radi sigurnosne politike (CSP).
   Ponašanje je isto: forma za email se ne šalje nigde, a slika knjige se uklanja ako ne može da se učita. */
(function(){
  var f = document.getElementById('newsletter');
  if (f) f.addEventListener('submit', function(e){ e.preventDefault(); });
  var book = document.querySelector('img[src$="intelligent-investor.jpg"]');
  if (book) {
    if (book.complete && !book.naturalWidth && book.getAttribute('loading') !== 'lazy') book.remove();
    else book.addEventListener('error', function(){ book.remove(); });
  }
})();

/* Pokreće hero animaciju na telefonu posle prvog iscrtavanja (vidi .js:not(.go) u CSS-u) */
(function(){
  function go(){ requestAnimationFrame(function(){ setTimeout(function(){ document.documentElement.classList.add('go'); }, 0); }); }
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
})();
