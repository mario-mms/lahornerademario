/* Galería de fotografías: navegación accesible, con enlaces normales como alternativa. */
(() => {
  const dialog = document.querySelector('#pastry-photo-dialog');
  const links = Array.from(document.querySelectorAll('[data-pastry-photo]'));
  if (!dialog || !links.length || typeof dialog.showModal !== 'function') return;

  const full = dialog.querySelector('[data-pastry-full]');
  const caption = dialog.querySelector('#pastry-dialog-caption');
  const count = dialog.querySelector('[data-pastry-count]');
  const close = dialog.querySelector('[data-pastry-close]');
  let current = 0;
  let opener = null;

  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const preview = link.querySelector('img');
    full.src = link.href;
    full.alt = preview.alt;
    caption.textContent = link.dataset.caption;
    count.textContent = `${current + 1} de ${links.length}`;
  }

  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      show(index);
      dialog.showModal();
      close.focus();
    });
  });

  close.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-pastry-prev]').addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-pastry-next]').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    full.removeAttribute('src');
    if (opener) opener.focus({ preventScroll: true });
  });
})();
