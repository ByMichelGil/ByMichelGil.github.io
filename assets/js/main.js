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
