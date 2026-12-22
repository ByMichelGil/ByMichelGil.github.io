if('scrollRestoration' in history)history.scrollRestoration='manual';
/*
  ByMichelGil website — v0.0000001
  Minimal JavaScript only. No framework, no build step.
  Current behavior: copy discount code buttons.
  TODO(v0.1): latest-video source (YouTube RSS/API) and Beehiiv embed wiring.
*/
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = button.getAttribute("data-copy");
    if (!code || !navigator.clipboard) return;
    await navigator.clipboard.writeText(code);
    const original = button.innerHTML;
    button.textContent = "Copiado";
    window.setTimeout(() => { button.innerHTML = original; }, 1600);
  });
});

// Latest video: reads the JSON updated daily by GitHub Actions.
(async () => {
  const title = document.getElementById('latest-video-title');
  if (!title) return;
  try {
    const response = await fetch('assets/data/latest-video.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const video = await response.json();
    title.textContent = video.title;
    document.getElementById('latest-video-link').href = video.url;
    document.getElementById('latest-video-button').href = video.url;
    document.getElementById('latest-video-thumb').src = video.thumbnail;
    const date = new Date(video.publishedAt);
    document.getElementById('latest-video-date').textContent =
      'Publicado el ' + date.toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) + '.';
  } catch (_) {
    // Static fallback in HTML stays visible.
  }
})();

// Popular carousel: re-renders from JSON ranked daily by view count.
(async () => {
  const track = document.querySelector('.popular-track');
  if (!track) return;
  try {
    const response = await fetch('assets/data/popular-videos.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const videos = await response.json();
    if (!Array.isArray(videos) || !videos.length) return;
    const card = (v) => {
      const a = document.createElement('a');
      a.className = 'popular-card'; a.href = v.url; a.target = '_blank'; a.rel = 'noopener';
      const img = document.createElement('img'); img.src = v.thumbnail; img.alt = ''; img.loading = 'lazy';
      const span = document.createElement('span'); span.textContent = v.title;
      const small = document.createElement('small');
      small.textContent = v.viewCount.toLocaleString('es') + ' vistas';
      a.append(img, span, small); return a;
    };
    track.replaceChildren(...videos.map(card), ...videos.map(card));
  } catch (_) { /* Static fallback cards stay. */ }
})();

// Popular carousel: loop auto-scroll; mouse position steers direction/speed.
(() => {
  const marquee = document.querySelector('.popular-marquee');
  if (!marquee) return;
  let pos = 0, speed = 0.74, touching = false, resumeTimer;
  marquee.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = marquee.getBoundingClientRect();
    const rel = (e.clientX - r.left) / r.width - 0.5; // -0.5 left, +0.5 right
    speed = Math.abs(rel) < 0.08 ? 0 : rel * 6; // center pauses, edges faster
  });
  marquee.addEventListener('pointerleave', () => speed = 0.74);
  marquee.addEventListener('touchstart', () => { touching = true; clearTimeout(resumeTimer); }, { passive: true });
  marquee.addEventListener('touchend', () => { resumeTimer = setTimeout(() => { touching = false; pos = marquee.scrollLeft; }, 2500); }, { passive: true });
  const step = () => {
    if (!touching && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pos += speed;
      const half = marquee.scrollWidth / 2;
      if (pos >= half) pos -= half;
      if (pos < 0) pos += half;
      marquee.scrollLeft = pos;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
})();

document.querySelectorAll('.copy-code').forEach(btn=>{btn.addEventListener('click',async()=>{const old=btn.textContent;try{await navigator.clipboard.writeText(btn.dataset.code);btn.textContent='¡Copiado! '+btn.dataset.code;}catch(e){btn.textContent=btn.dataset.code;}setTimeout(()=>btn.textContent=old,1800);});});

(function(){var b=document.querySelector('.burger'),d=document.querySelector('.drawer'),bd=document.querySelector('.drawer-backdrop');if(!b||!d)return;var nav=document.querySelector('.main-nav'),soc=document.querySelector('.site-header .social-icons');if(nav)d.innerHTML=nav.innerHTML;if(soc){var s=soc.cloneNode(true);d.appendChild(s);}function close(){document.body.classList.remove('menu-open');b.setAttribute('aria-expanded','false');}b.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');b.setAttribute('aria-expanded',o);});if(bd)bd.addEventListener('click',close);d.addEventListener('click',function(e){if(e.target.closest('a'))close();});})();

/* Mejoras UX: buscador, video dentro de la página, kit por uso */
(function(){
  var input=document.getElementById('buscador-codigos');
  if(input){input.addEventListener('input',function(){
    var q=input.value.toLowerCase();
    document.querySelectorAll('#codigos .code-row').forEach(function(el){
      el.style.display=el.textContent.toLowerCase().includes(q)?'':'none';
    });
    document.querySelectorAll('#codigos .brand-head, #codigos .brand-code').forEach(function(el){
      el.style.display=q?'none':'';
    });
  });}
  var link=document.getElementById('latest-video-link');
  if(link){
    link.style.position='relative';
    var play=document.createElement('span');play.className='video-play';play.textContent='▶';
    link.appendChild(play);
    link.addEventListener('click',function(ev){
      ev.preventDefault();
      var id=(link.href.match(/v=([\w-]+)/)||[])[1];
      if(!id)return;
      link.outerHTML='<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="Último video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
    });
  }
  var kits={
    escritorio:['ESR CryoBoost 3 en 1','UPERFECT GR16HQ','UGREEN Nexode 100W'],
    viajar:['ESR Xtend 45W','ESR Geo Wallet','Pitaka'],
    crear:['UPERFECT GR16HQ','ESR Geo Digital Pencil','ESR CryoBoost 3 en 1'],
    iphone:['ESR Cyclone 25W','Pitaka','ESR Geo Wallet']
  };
  var result=document.getElementById('kit-result');
  function showKit(k){
    if(!result)return;
    var rows=[].slice.call(document.querySelectorAll('#codigos .code-row'));
    result.innerHTML='';
    kits[k].forEach(function(name){
      var found=rows.find(function(r){return r.textContent.includes(name);});
      if(found)result.appendChild(found.cloneNode(true));
    });
  }
  document.querySelectorAll('.kit-btn').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.kit-btn').forEach(function(x){x.classList.remove('active');});
      b.classList.add('active');showKit(b.dataset.kit);
    });
  });
  showKit('escritorio');
})();
