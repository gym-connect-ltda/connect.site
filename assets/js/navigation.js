/* Navegação: estado do cabeçalho e menu responsivo. */
(() => {
  "use strict";
  const header = document.getElementById("siteNav");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");
  const close = document.getElementById("mobileClose");
  if (!header) return;

  let scheduled = false;
  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 40);
    scheduled = false;
  }
  window.addEventListener("scroll", () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateHeader);
    }
  }, { passive: true });
  updateHeader();

  // Without native dialog support the regular navigation remains available.
  if (!toggle || !menu || !close || typeof menu.showModal !== "function") return;
  document.body.classList.add("nav-ready");
  function closeMenu() {
    if (menu.open) menu.close();
  }
  toggle.addEventListener("click", () => {
    menu.showModal();
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("dialog-open");
    close.focus();
  });
  close.addEventListener("click", closeMenu);
  menu.addEventListener("close", () => {
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("dialog-open");
  });
  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      closeMenu();
      const href = link.getAttribute("href");
      if (!href.startsWith("#")) return;
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });
  window.matchMedia("(min-width: 921px)").addEventListener("change", event => {
    if (event.matches) closeMenu();
  });
})();
