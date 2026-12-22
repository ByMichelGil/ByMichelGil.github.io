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

/* Productos Amazon solo para el buscador: invisibles hasta buscar */
(function(){
  var items=[
    ['UGREEN Nexode 100W (Amazon)','Cargador GaN 4 puertos','https://amzn.to/3X9XQ42'],
    ['Cable USB-C UGREEN 100W','Pack de 2 cables','https://amzn.to/4re4VOK'],
    ['JBL Flip 6','Parlante Bluetooth portátil','https://amzn.to/3JQu41c'],
    ['DJI Osmo Mobile 6','Gimbal para celular','https://amzn.to/47UjJuk'],
    ['DJI Osmo Mobile 7P','Gimbal para iPhone','https://amzn.to/3JMvWYP'],
    ['Anker MagGo Power Bank','Batería magnética 10.000 mAh','https://amzn.to/4o2pRVX'],
    ['Logitech Pebble i345','Mouse Bluetooth','https://amzn.to/487XP5r'],
    ['Logitech Pebble Keys 2 K380s','Teclado Bluetooth','https://amzn.to/3KfQMji'],
    ['UGREEN Revodok Pro Hub','Hub USB-C 6 en 1, 4K','https://amzn.to/4icPwtG'],
    ['Lisen Soporte iPad','Soporte ajustable para tablet','https://amzn.to/49B5drN'],
    ['Anker Prime Charger 100W','Cargador GaN 3 puertos','https://amzn.to/4uKUVhf'],
    ['Sony ZV-E10','Mi cámara principal','https://amzn.to/3LJrrPc'],
    ['Sigma 18-50mm f/2.8','Mi lente para la Sony','https://amzn.to/3LH18t3'],
    ['DJI Osmo Pocket 3','Cámara de bolsillo con gimbal','https://amzn.to/4oNF3HT'],
    ['Dummy Battery ZV-E10','Batería falsa para grabar sin parar','https://amzn.to/4o7MYyx'],
    ['SanDisk Extreme 2TB','Disco SSD portátil','https://amzn.to/43K5qpE'],
    ['Ulanzi MT-44','Trípode extensible para celular','https://amzn.to/4pnUqXk'],
    ['Ulanzi ST-06S','Soporte de celular para trípode','https://amzn.to/488xaFT'],
    ['SmallRig Magic Arm','Brazo mágico con abrazadera','https://amzn.to/4a3MGFo']
  ];
  var container=document.querySelector('#codigos .code-rows');
  var input=document.getElementById('buscador-codigos');
  if(!container||!input)return;
  var wrap=document.createElement('div');wrap.className='code-rows';wrap.id='amazon-search-only';wrap.style.display='none';
  items.forEach(function(it){
    var a=document.createElement('a');a.className='code-row amazon-only';a.href=it[2];a.target='_blank';a.rel='noopener sponsored';
    var fb={"B091Z6JNX4": "assets/images/ugreen.svg", "B08D6NCQ1Z": "assets/images/ugreen.svg", "B08LMXGVG7": "assets/images/keyboard.svg", "B0D1XLNWP2": "assets/images/ugreen.svg", "B0CST4CYVH": "assets/images/lisen-360.svg", "B0CZ6LXL8R": "assets/images/xtend.svg", "B09JVBB36L": "assets/images/sony-zv-e10.svg", "B0B1TRF224": "assets/images/lisen-360.svg", "B087T4T8D5": "assets/images/lisen-360.svg", "B08BCRSV4H": "assets/images/sony-zv-e10.svg"};var asin={"3X9XQ42": "B091Z6JNX4", "4re4VOK": "B08D6NCQ1Z", "3JQu41c": "B09GJVTRNZ", "47UjJuk": "B0B7XD7R43", "3JMvWYP": "B07FTG84SW", "4o2pRVX": "B0D7DKJ75M", "487XP5r": "B08LMXGVG7", "3KfQMji": "B0BT4DP7SC", "4icPwtG": "B0D1XLNWP2", "49B5drN": "B0CST4CYVH", "4uKUVhf": "B0CZ6LXL8R", "3LJrrPc": "B0FLSPG85G", "3LH18t3": "B09JVBB36L", "4oNF3HT": "B0CG19QXWD", "4o7MYyx": "B08BCRSV4H", "43K5qpE": "B08HN37XC1", "4pnUqXk": "B09T92NK4J", "488xaFT": "B0B1TRF224", "4a3MGFo": "B087T4T8D5"}[it[2].split('/').pop()];a.innerHTML='<img src="'+(fb[asin]||('https://images-na.ssl-images-amazon.com/images/P/'+asin+'.01._SCLZZZZZZZ_.jpg'))+'" alt="'+it[0]+'" loading="lazy"><span><strong>'+it[0]+'</strong><small>'+it[1]+' · Amazon</small></span><em>Ver →</em>';
    wrap.appendChild(a);
  });
  container.parentNode.insertBefore(wrap,container.nextSibling);
  input.addEventListener('input',function(){
    var q=input.value.toLowerCase().trim();
    var any=false;
    wrap.querySelectorAll('.amazon-only').forEach(function(el){
      var show=q.length>1&&el.textContent.toLowerCase().includes(q);
      el.style.display=show?'':'none';if(show)any=true;
    });
    wrap.style.display=any?'':'none';
  });
})();

/* Sugeridor del buscador: sugiere mientras escribes */
(function(){
  var input=document.getElementById('buscador-codigos');
  if(!input)return;
  var box=document.createElement('div');box.className='search-suggest';box.style.display='none';
  input.parentNode.style.position='relative';
  input.parentNode.appendChild(box);
  function allItems(){
    var out=[];
    document.querySelectorAll('#codigos .code-row').forEach(function(el){
      var t=el.querySelector('strong');
      if(t)out.push({name:t.textContent,href:el.href});
    });
    return out;
  }
  input.addEventListener('input',function(){
    var q=input.value.toLowerCase().trim();
    if(q.length<2){box.style.display='none';return;}
    var hits=allItems().filter(function(i){return i.name.toLowerCase().includes(q);}).slice(0,6);
    if(!hits.length){box.style.display='none';return;}
    box.innerHTML=hits.map(function(i){return '<a href="'+i.href+'" target="_blank" rel="noopener">'+i.name+'</a>';}).join('');
    box.style.display='';
  });
  document.addEventListener('click',function(e){if(!box.contains(e.target)&&e.target!==input)box.style.display='none';});
})();

/* Sugeridor inteligente: sinónimos, sin tildes, siempre sugiere algo */
(function(){
  var input=document.getElementById('buscador-codigos');
  if(!input)return;
  var synonyms={camara:'sony dji pocket lente',foto:'sony lente',video:'sony dji gimbal microfono',grabar:'sony dji gimbal',cargar:'cargador xtend cryoboost cyclone nexode anker',bateria:'power bank anker xtend',energia:'cargador power',musica:'jbl parlante',sonido:'jbl',teclado:'logitech pebble rebound',mouse:'logitech pebble',raton:'logitech pebble',ipad:'pencil teclado funda soporte lisen',lapiz:'pencil geo',pantalla:'uperfect monitor gr16hq',monitor:'uperfect',viaje:'xtend wallet power',cartera:'wallet geo',billetera:'wallet',funda:'pitaka shift case',estuche:'pitaka',disco:'sandisk ssd',almacenamiento:'sandisk',tripode:'ulanzi',soporte:'ulanzi lisen smallrig',hub:'revodok ugreen',cable:'usb ugreen xtend',watch:'cryoboost apple watch',reloj:'cryoboost',airpods:'cryoboost',iphone:'cyclone pitaka wallet xtend',macbook:'uperfect nexode hub',escritorio:'cryoboost uperfect nexode'};
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  function expand(q){var out=q;Object.keys(synonyms).forEach(function(k){if(q.includes(k))out+=' '+synonyms[k];});return out;}
  var box=document.querySelector('.search-suggest');
  if(!box)return;
  input.addEventListener('input',function(){
    var q=norm(input.value.trim());
    if(q.length<2){box.style.display='none';return;}
    var terms=expand(q).split(/\s+/);
    var scored=[];
    document.querySelectorAll('#codigos .code-row').forEach(function(el){
      var name=el.querySelector('strong');if(!name)return;
      var text=norm(el.textContent),score=0;
      terms.forEach(function(t){if(t.length>2&&text.includes(t))score+=2;});
      if(norm(name.textContent).includes(q))score+=5;
      scored.push({name:name.textContent,href:el.href,score:score});
    });
    scored.sort(function(a,b){return b.score-a.score;});
    var hits=scored.filter(function(i){return i.score>0;}).slice(0,6);
    if(!hits.length)hits=scored.slice(0,4);
    box.innerHTML=hits.map(function(i){return '<a href="'+i.href+'" target="_blank" rel="noopener">'+i.name+'</a>';}).join('');
    box.style.display='';
  });
})();
