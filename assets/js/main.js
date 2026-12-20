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
