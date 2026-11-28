(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* boot */
  var boot = document.getElementById('boot');
  if (boot && !reduce){
    var bar = document.getElementById('bootbar'), pct = document.getElementById('bootpct'), p = 0;
    var t = setInterval(function(){
      p += Math.random() * 16 + 6;
      if (p >= 100){ p = 100; clearInterval(t); setTimeout(function(){ boot.classList.add('done'); }, 260); }
      bar.style.width = p + '%';
      pct.textContent = ('00' + Math.floor(p)).slice(-3) + '%';
    }, 90);
  } else if (boot){ boot.classList.add('done'); }

  /* reveal */
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){
          e.target.classList.add('in');
          var bars = e.target.querySelectorAll('.bar i');
          bars.forEach(function(b){ b.style.width = b.getAttribute('data-level') + '%'; });
          io.unobserve(e.target);
        }
      });
    }, {threshold:.16, rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){ io.observe(el); });
  } else {
    els.forEach(function(el){
      el.classList.add('in');
      el.querySelectorAll('.bar i').forEach(function(b){ b.style.width = b.getAttribute('data-level') + '%'; });
    });
  }

  /* progress + nav state */
  var nav = document.getElementById('nav'), prog = document.getElementById('progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('#navlinks a'));
  var sections = links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
  function onScroll(){
    var y = window.scrollY || window.pageYOffset;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    if (y > 20) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
    var idx = 0;
    for (var i = 0; i < sections.length; i++){
      if (sections[i] && sections[i].getBoundingClientRect().top <= 140) idx = i;
    }
    links.forEach(function(a, i){ a.classList.toggle('active', i === idx); });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* cursor glow */
  var glow = document.getElementById('glow');
  if (glow && !reduce && window.matchMedia('(pointer:fine)').matches){
    window.addEventListener('mousemove', function(e){
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      glow.style.opacity = '1';
    }, {passive:true});
    window.addEventListener('mouseleave', function(){ glow.style.opacity = '0'; });
  }

  /* year */
  var yr = new Date().getFullYear();
  document.querySelectorAll('.foot-in span').forEach(function(s){
    if (s.textContent.indexOf('©') === 0) s.textContent = '© ' + yr + ' Mostafa Adel';
  });
})();
