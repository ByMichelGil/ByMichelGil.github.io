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
  let pos = 0, speed = 0.74, touching = false, resumeTimer, mouseOver = false;
  marquee.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = marquee.getBoundingClientRect();
    const rel = (e.clientX - r.left) / r.width - 0.5; // -0.5 left, +0.5 right
    speed = Math.abs(rel) < 0.08 ? 0 : rel * 6; // center pauses, edges faster
  });
  marquee.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') mouseOver = true; });
  marquee.addEventListener('pointerleave', () => { speed = 0.74; mouseOver = false; });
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
    // Center focus: only the single card nearest the center line grows.
    const cards = [...marquee.querySelectorAll('.popular-card')];
    if (!mouseOver) {
      cards.forEach((c) => { c.style.transform = ''; c.style.zIndex = ''; });
    } else {
      const mid = marquee.getBoundingClientRect().left + marquee.clientWidth / 2;
      let nearest = null, best = Infinity;
      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - mid);
        if (dist < best) { best = dist; nearest = card; }
      });
      cards.forEach((card) => {
        const on = card === nearest;
        card.style.transform = on ? 'scale(1.08)' : '';
        card.style.zIndex = on ? '3' : '';
      });
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
})();
