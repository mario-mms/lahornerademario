/* Menú móvil y año automático del pie. Cabecera y pie están incluidos directamente en cada HTML. */
(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
      siteNav.classList.toggle("is-open", !isOpen);
    });
  }
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
})();

/* Aparición progresiva compartida. Una sola observación por elemento; sin
   scroll listeners, dependencias, ni contenido oculto antes de la animación. */
(() => {
  if (!("IntersectionObserver" in window) || !window.matchMedia ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const elements = document.querySelectorAll("[data-reveal]");
  if (!elements.length) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.01, rootMargin: "0px 0px -24px 0px" });
  // No animar contenido que ya está visible al abrir o restaurar la página.
  for (const element of elements) {
    if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
  }
})();
