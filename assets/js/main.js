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

/* Movimiento editorial. El modo de prueba se activa explícitamente por pestaña;
   sin JavaScript o con movimiento reducido el contenido es completamente visible. */
(() => {
  if (!window.matchMedia) return;
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const wide = window.matchMedia("(min-width: 861px)");
  const flag = new URLSearchParams(location.search).get("movimiento");
  const key = "hornera-motion-preview";
  let preview = flag === "1";
  try {
    if (flag === "1") sessionStorage.setItem(key, "1");
    if (flag === "0") sessionStorage.removeItem(key);
    preview = flag !== "0" && sessionStorage.getItem(key) === "1";
  } catch { /* La URL sigue funcionando con almacenamiento bloqueado. */ }
  root.classList.toggle("motion-preview", preview);

  const items = [...document.querySelectorAll("[data-reveal]")];
  const hero = document.querySelector(".interior-hero");
  const photo = hero?.querySelector(".interior-hero-image");
  const header = document.querySelector(".site-header-shell");
  let observer = null;
  let pending = [];
  let frame = 0;
  let enabled = false;

  function update() {
    frame = 0;
    if (!enabled) return;
    if (photo) {
      if (!wide.matches) {
        photo.style.removeProperty("--hero-shift");
        photo.style.removeProperty("--hero-scale");
      } else {
        const rect = hero.getBoundingClientRect();
        if (rect.bottom > 0) {
          const top = header?.getBoundingClientRect().bottom || 0;
          const progress = Math.max(0, Math.min(1, (top - rect.top) / Math.max(1, rect.height)));
          photo.style.setProperty("--hero-shift", `${Math.min(27, rect.height * .038) * progress}px`);
          photo.style.setProperty("--hero-scale", String(1 + .09 * progress));
        }
      }
    }
    // Alternativa ligera para navegadores sin IntersectionObserver.
    if (!observer && pending.length) {
      pending = pending.filter(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top >= window.innerHeight - 24 || rect.bottom <= 0) return true;
        element.classList.add("is-revealed");
        return false;
      });
    }
  }

  function schedule() {
    if (!frame && enabled) frame = requestAnimationFrame(update);
  }

  function syncMotion() {
    const next = preview || !reduced.matches;
    if (next === enabled) return;
    enabled = next;
    root.classList.toggle("motion-enabled", enabled);
    if (!enabled) {
      observer?.disconnect();
      observer = null;
      pending = [];
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      photo?.style.removeProperty("--hero-shift");
      photo?.style.removeProperty("--hero-scale");
      items.forEach(element => element.classList.remove("is-revealed"));
      return;
    }

    // Los elementos ya vistos al restaurar la página no vuelven a animarse.
    pending = items.filter(element => element.getBoundingClientRect().bottom > 0);
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        if (!enabled) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      }, { threshold: .01, rootMargin: "0px 0px -24px 0px" });
      pending.forEach(element => observer.observe(element));
      pending = [];
    }
    if (photo || pending.length) {
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      schedule();
    }
  }

  syncMotion();
  reduced.addEventListener?.("change", syncMotion);
})();
