/**
 * Exibe a identidade da marca enquanto a primeira tela é preparada.
 * Não espera fontes remotas, imagens de outras seções nem serviços externos.
 */
(function () {
  "use strict";

  const root = document.documentElement;
  if (!document.getElementById("preloader")) return;

  const MIN_VISIBLE_MS = 650; // apresentação breve, inclusive em cache
  const MAX_WAIT_MS = 2500; // contingência caso algum recurso não responda
  let active = true;
  let ready = false;
  let paintedAt = null;
  let releaseTimer;
  let fallbackTimer;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function dismiss() {
    if (!active) return;
    active = false;
    clearTimeout(releaseTimer);
    clearTimeout(fallbackTimer);
    root.classList.remove("is-loading");
    document.removeEventListener("keydown", dismissOnKey, true);
    window.removeEventListener("pagehide", dismiss);
  }

  function dismissOnKey(event) {
    if (event.key === "Tab" || event.key === "Escape") dismiss();
  }

  function releaseWhenReady() {
    if (!active || !ready) return;
    if (reducedMotion) {
      dismiss();
      return;
    }
    if (paintedAt === null) return;
    const remaining = Math.max(0, MIN_VISIBLE_MS - (performance.now() - paintedAt));
    clearTimeout(releaseTimer);
    if (remaining === 0) dismiss();
    else releaseTimer = setTimeout(dismiss, remaining);
  }

  function waitForHero() {
    if (!active) return;
    // Usa a mesma variante e URL já indicadas pelos preloads da página.
    const preload = Array.from(document.querySelectorAll('link[rel="preload"][as="image"]'))
      .find(link => !link.media || window.matchMedia(link.media).matches);
    if (!preload) {
      ready = true;
      releaseWhenReady();
      return;
    }
    const hero = new Image();
    const onHeroReady = () => {
      if (ready) return;
      ready = true;
      releaseWhenReady();
    };
    hero.onload = onHeroReady;
    hero.onerror = onHeroReady; // o conteúdo continua legível se a imagem falhar
    hero.src = preload.href;
    if (hero.complete) onHeroReady();
  }

  // Registra primeiro a saída de emergência para nunca prender a página.
  fallbackTimer = setTimeout(dismiss, MAX_WAIT_MS);
  root.classList.add("is-loading");
  document.addEventListener("keydown", dismissOnKey, true);
  window.addEventListener("pagehide", dismiss);

  if (!reducedMotion) {
    // Dois frames: a contagem começa após oportunidade de pintar o preloader.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (!active) return;
        paintedAt = performance.now();
        releaseWhenReady();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", waitForHero, { once: true });
  } else {
    waitForHero();
  }
})();
