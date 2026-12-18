(() => {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const containers = [...document.querySelectorAll('[data-project-list]')];
  if (!containers.length) return;

  const category = document.body.dataset.category;
  const items = projects.filter((project) => project.category === category);
  const escape = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const hasVideo = (project) => Boolean(project.video);

  const card = (project) => {
    const isArt = category === 'illustration';
    const tag = isArt ? 'button' : 'a';
    const attrs = isArt
      ? `type="button" data-art-showcase="${escape(project.id)}" aria-label="View ${escape(project.title)} in artwork showcase"`
      : `href="project.html?id=${encodeURIComponent(project.id)}"`;
    return `
    <${tag} class="gallery-card${hasVideo(project) ? ' gallery-card-video' : ''}" ${attrs}>
      <div class="gallery-visual tone-${escape(project.tone || 'pink')}" ${project.thumbRatio ? `style="--thumb-ratio:${Number(project.thumbRatio)}"` : ''} ${project.thumbnail ? '' : 'data-placeholder="EXAMPLE — REPLACE WITH ARTWORK"'}>
        ${project.thumbnail ? `<img src="${escape(project.thumbnail.startsWith('http') ? project.thumbnail : `../${project.thumbnail}`)}" alt="${escape(project.title)}" loading="lazy">` : `<span class="gallery-mark" aria-hidden="true">${escape(project.mark || '✳')}</span>`}
      </div>
      <div class="gallery-card-meta"><div><h2>${escape(project.title)}</h2><p>${escape(project.type)} · ${escape(project.year)}</p></div></div>
    </${tag}>`;
  };

  const render = (container, filtered) => {
    container.innerHTML = filtered.length ? filtered.map(card).join('') : '<p class="empty-state">No projects in this category yet.</p>';
  };

  if (category === 'illustration') {
    containers.forEach((container) => {
      const group = container.dataset.projectGroup;
      const layout = {
        Illustration: 'gallery-grid--masonry',
        Commission: 'gallery-grid--balanced',
        'Character Design': 'gallery-grid--balanced',
        'Banner Illustration': 'gallery-grid--banners'
      }[group];
      if (layout) container.classList.add(layout);
      render(container, items.filter((project) => project.type === group));
    });
    const dialog = document.querySelector('[data-art-showcase-dialog]');
    if (dialog) {
      const frames = [...dialog.querySelectorAll('[data-showcase-frame]')];
      const caption = dialog.querySelector('[data-showcase-caption]');
      const artProjects = items.filter((project) => project.coverImage || project.thumbnail);
      let current = 0;
      let activeFrame = 0;
      let isAnimating = false;
      let closeTimer;
      let switchTimer;

      const show = (index, direction = 0) => {
        if (!artProjects.length || (direction !== 0 && isAnimating)) return;
        current = (index + artProjects.length) % artProjects.length;
        const project = artProjects[current];
        const source = project.coverImage || project.thumbnail;

        if (direction === 0) {
          frames.forEach((frame) => frame.classList.remove('is-current', 'is-exiting-left', 'is-exiting-right', 'is-from-left', 'is-from-right', 'is-entering-from-left', 'is-entering-from-right', 'is-leaving-left', 'is-leaving-right'));
          const frame = frames[activeFrame];
          frames.forEach((item) => { item.onload = null; item.onerror = null; });
          frame.src = `../${escape(source)}`;
          frame.alt = project.title;
          frame.classList.add('is-current');
          caption.textContent = `${project.title} · ${project.type}`;
          return;
        }

        isAnimating = true;
        const outgoing = frames[activeFrame];
        activeFrame = 1 - activeFrame;
        const incoming = frames[activeFrame];
        incoming.classList.remove('is-current', 'is-exiting-left', 'is-exiting-right', 'is-from-left', 'is-from-right', 'is-entering-from-left', 'is-entering-from-right', 'is-leaving-left', 'is-leaving-right');
        incoming.classList.add(direction > 0 ? 'is-from-right' : 'is-from-left');
        incoming.alt = project.title;
        caption.textContent = `${project.title} · ${project.type}`;
        let slideStarted = false;
        const startSlide = () => {
          if (slideStarted || !dialog.open) return;
          slideStarted = true;
          incoming.classList.remove('is-from-left', 'is-from-right');
          incoming.classList.add(direction > 0 ? 'is-entering-from-right' : 'is-entering-from-left');
          outgoing.classList.remove('is-current');
          outgoing.classList.add(direction > 0 ? 'is-leaving-left' : 'is-leaving-right');
          window.clearTimeout(switchTimer);
          switchTimer = window.setTimeout(() => {
            outgoing.classList.remove('is-leaving-left', 'is-leaving-right');
            incoming.classList.remove('is-entering-from-left', 'is-entering-from-right');
            incoming.classList.add('is-current');
            isAnimating = false;
          }, 440);
        };
        incoming.onload = startSlide;
        incoming.onerror = startSlide;
        incoming.src = `../${escape(source)}`;
        if (incoming.complete && incoming.naturalWidth) requestAnimationFrame(startSlide);
      };
      const close = () => {
        if (!dialog.open || dialog.classList.contains('is-closing')) return;
        dialog.classList.add('is-closing');
        closeTimer = window.setTimeout(() => {
          dialog.close();
          dialog.classList.remove('is-closing');
        }, 180);
        window.clearTimeout(switchTimer);
        frames.forEach((frame) => { frame.onload = null; frame.onerror = null; });
        isAnimating = false;
      };

      containers.forEach((container) => container.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-art-showcase]');
        if (!trigger) return;
        event.preventDefault();
        const index = artProjects.findIndex((project) => project.id === trigger.dataset.artShowcase);
        if (index < 0) return;
        window.clearTimeout(closeTimer);
        dialog.classList.remove('is-closing');
        show(index);
        dialog.showModal();
      }));
      dialog.querySelector('[data-showcase-close]').addEventListener('click', close);
      dialog.querySelector('[data-showcase-previous]').addEventListener('click', () => show(current - 1, -1));
      dialog.querySelector('[data-showcase-next]').addEventListener('click', () => show(current + 1, 1));
      dialog.addEventListener('click', (event) => {
        if (!event.target.closest('[data-showcase-frame], [data-showcase-caption], .art-showcase-arrow, .art-showcase-close')) close();
      });
      dialog.addEventListener('cancel', (event) => { event.preventDefault(); close(); });
      dialog.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') show(current - 1, -1);
        if (event.key === 'ArrowRight') show(current + 1, 1);
      });
    }
  } else {
    if (category === 'gamedev') containers[0].classList.add('gallery-grid--game');
    render(containers[0], items);
  }
})();
