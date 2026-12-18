(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const slots = [...document.querySelectorAll('[data-featured-category]')];
  if (!slots.length) return;

  const escape = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const randomItem = (items) => items[Math.floor(Math.random() * items.length)];
  const videoObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting && !document.hidden) {
        if (!video.src) { video.src = video.dataset.previewSrc; video.load(); }
        video.play().catch(() => {});
      } else video.pause();
    }), { rootMargin: '160px 0px' })
    : null;

  function render(slot, project, index, animate = false) {
    const category = slot.dataset.featuredCategory;
    const oldVideo = slot.querySelector('.project-preview-video');
    if (oldVideo && videoObserver) videoObserver.unobserve(oldVideo);
    oldVideo?.pause();

    const imageSource = project.thumbnail || project.coverImage;
    const preview = category === 'animation'
      ? `<img class="project-preview-image" src="${escape(project.thumbnail || '')}" alt="${escape(project.title)}" loading="lazy">`
      : `<img class="project-preview-image" src="${escape(imageSource)}" alt="${escape(project.title)}" loading="lazy">`;
    const label = category === 'illustration' ? 'ILLUSTRATION' : category === 'animation' ? 'ANIMATION' : 'GAME';
    const categoryName = category === 'illustration' ? 'ART' : category === 'animation' ? 'ANIMATION' : 'GAME';

    if (animate) slot.classList.add('is-changing');
    const update = () => {
      slot.href = category === 'illustration' ? 'pages/illustration.html' : category === 'animation' ? 'pages/animation.html' : 'pages/gamedev.html';
      slot.innerHTML = `<div class="project-visual visual-${index + 1}">${preview}<span class="visual-caption">${label}<br>${escape(project.title)}</span>${category === 'animation' ? '<span class="play-mark" aria-hidden="true">▷</span>' : ''}</div><div class="project-meta"><span>${escape(project.title)}</span><span>${categoryName} ↗</span></div>`;
      const newVideo = slot.querySelector('.project-preview-video');
      if (newVideo && videoObserver) videoObserver.observe(newVideo);
      else if (newVideo && !document.hidden) {
        newVideo.src = newVideo.dataset.previewSrc;
        newVideo.play().catch(() => {});
      }
      if (animate) requestAnimationFrame(() => slot.classList.remove('is-changing'));
    };

    if (animate) window.setTimeout(update, 220);
    else update();
  }

  slots.forEach((slot, index) => {
    const category = slot.dataset.featuredCategory;
    const candidates = projects.filter((project) => project.category === category && (
      category === 'animation' ? Boolean(project.video) : project.thumbnail || project.coverImage
    ));
    if (!candidates.length) return;

    let current = randomItem(candidates);
    render(slot, current, index);
    if (candidates.length < 2) return;

    const rotate = () => {
      if (document.hidden || slot.matches(':hover, :focus-within')) return;
      const options = candidates.filter((project) => project.id !== current.id);
      current = randomItem(options);
      render(slot, current, index, true);
    };
    window.setTimeout(() => window.setInterval(rotate, 7000), index * 1700);
  });
})();
