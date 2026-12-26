(() => {
  const dialog = document.querySelector('[data-rigging-lightbox]');
  const player = dialog?.querySelector('video');
  if (!dialog || !player) return;

  const closeButton = dialog.querySelector('[data-rigging-close]');

  const openVideo = (card) => {
    const source = card.querySelector('video source')?.src;
    if (!source || dialog.open) return;
    dialog.classList.toggle('is-large', card.dataset.riggingSize === 'large');
    player.src = source;
    dialog.showModal();
    player.play().catch(() => {});
  };

  document.querySelectorAll('[data-rigging-expand]').forEach((card) => {
    card.addEventListener('click', () => openVideo(card));
    card.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openVideo(card);
    });
  });

  closeButton?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
    dialog.classList.remove('is-large');
  });
})();
