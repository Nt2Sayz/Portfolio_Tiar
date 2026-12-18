(() => {
  const dialog = document.querySelector('[data-lightbox]');
  const images = [...document.querySelectorAll('[data-lightbox-image]')];
  if (!dialog || !images.length) return;
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('[data-lightbox-caption]');
  let current = 0;

  const show = (index) => {
    current = (index + images.length) % images.length;
    const item = images[current];
    const source = item.dataset.src || item.currentSrc || item.querySelector('img')?.currentSrc || item.querySelector('img')?.src;
    image.src = source;
    image.alt = item.alt || item.querySelector('img')?.alt || '';
    caption.textContent = item.dataset.caption || item.querySelector('img')?.dataset.caption || image.alt;
  };
  images.forEach((item, index) => item.addEventListener('click', () => {
    show(index);
    dialog.showModal();
  }));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-previous]').addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
