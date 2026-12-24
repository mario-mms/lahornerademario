/* Interacciones de la carta de cafetería; la imagen grande se carga al abrir. */
(() => {
  const dialog = document.querySelector("#breakfast-dialog");
  if (dialog && typeof dialog.showModal === "function") {
    const zoom = dialog.querySelector("[data-breakfast-zoom]");
    const scroll = dialog.querySelector(".cafe-dialog-scroll");
    const fullImage = dialog.querySelector("[data-breakfast-full]");
    let opener;

    function resetZoom() {
      dialog.classList.remove("is-zoomed");
      zoom.setAttribute("aria-pressed", "false");
      zoom.textContent = "Ampliar";
      scroll.scrollTo(0, 0);
    }

    document.querySelectorAll("[data-breakfast-open]").forEach((link) => {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", (event) => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        opener = link;
        if (fullImage && !fullImage.hasAttribute("src")) fullImage.src = fullImage.dataset.breakfastFull;
        dialog.showModal();
        resetZoom();
      });
    });

    zoom.addEventListener("click", () => {
      const enlarged = dialog.classList.toggle("is-zoomed");
      zoom.setAttribute("aria-pressed", String(enlarged));
      zoom.textContent = enlarged ? "Ajustar" : "Ampliar";
      scroll.scrollTo(0, 0);
    });

    dialog.querySelector("[data-breakfast-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      }
    });
    dialog.addEventListener("close", () => {
      resetZoom();
      if (opener) opener.focus({ preventScroll: true });
    });
  }

})();
