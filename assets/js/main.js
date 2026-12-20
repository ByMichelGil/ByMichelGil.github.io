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

// Popular carousel: gentle auto-scroll, arrows, finger/wheel scroll.
(() => {
  const marquee = document.querySelector('.popular-marquee');
  if (!marquee) return;
  let paused = false, resumeTimer;
  const pause = (ms) => { paused = true; clearTimeout(resumeTimer); resumeTimer = setTimeout(() => paused = false, ms); };
  marquee.addEventListener('pointerenter', () => paused = true);
  marquee.addEventListener('pointerleave', () => paused = false);
  marquee.addEventListener('touchstart', () => pause(4000), { passive: true });
  marquee.addEventListener('wheel', () => pause(3000), { passive: true });
  const step = () => {
    if (!paused && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      marquee.scrollLeft += 0.6;
      if (marquee.scrollLeft >= marquee.scrollWidth / 2) marquee.scrollLeft -= marquee.scrollWidth / 2;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  const jump = (dir) => { pause(4000); marquee.scrollBy({ left: dir * 320, behavior: 'smooth' }); };
  document.querySelector('[data-popular-prev]')?.addEventListener('click', () => jump(-1));
  document.querySelector('[data-popular-next]')?.addEventListener('click', () => jump(1));
})();
