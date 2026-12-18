(() => {
  const dialog = document.querySelector('[data-video-modal]');
  const content = dialog?.querySelector('[data-video-content]');
  if (!dialog || !content) return;

  document.querySelectorAll('[data-open-video]').forEach((button) => button.addEventListener('click', () => {
    const source = button.dataset.openVideo;
    if (!source) return;
    if (button.hasAttribute('data-embed-video')) {
      const frame = document.createElement('iframe');
      frame.src = source;
      frame.title = 'Project video';
      frame.allow = 'fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      content.replaceChildren(frame);
    } else {
      const video = document.createElement('video');
      video.controls = true;
      video.preload = 'none';
      video.playsInline = true;
      video.src = source;
      content.replaceChildren(video);
      video.play().catch(() => {});
    }
    dialog.showModal();
  }));

  const close = () => { content.replaceChildren(); };
  dialog.querySelector('[data-video-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', close);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
})();
