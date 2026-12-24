(() => {
  const root = document.querySelector('[data-project-detail]');
  const allProjects = window.PORTFOLIO_PROJECTS || [];
  const id = new URLSearchParams(window.location.search).get('id');
  const project = allProjects.find((item) => item.id === id);
  const escape = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const youtubeId = (source = '') => String(source).match(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|watch\?v=))([\w-]{11})/)?.[1] || '';
  if (!root) return;

  if (!project) {
    root.innerHTML = '<div class="page-kicker"><a href="../index.html">HOME</a><span>／</span> PROJECT</div><section class="not-found"><p class="eyebrow">THIS LITTLE WORLD IS MISSING</p><h1>Project not found<span class="heading-dot">.</span></h1><p>This link may be incorrect, or the project has not been added yet.</p><a class="pill-link" href="illustration.html">Back to the gallery ↗</a></section>';
    document.title = 'Project not found — My Creative Universe';
    return;
  }

  if (project.category === 'gamedev') root.classList.add('project-detail--game');
  if (project.category === 'animation') root.classList.add('project-detail--animation');

  const list = (values = []) => values.length ? `<ul>${values.map((value) => `<li>${escape(value)}</li>`).join('')}</ul>` : '<p>Details coming soon.</p>';
  const description = String(project.description || '').trim().split(/\n\s*\n/).filter(Boolean).map((paragraph) => `<p>${paragraph.split(/\n/).map(escape).join('<br>')}</p>`).join('');
  const videoId = youtubeId(project.video);
  const playerOrigin = window.location.origin !== 'null' ? `&origin=${encodeURIComponent(window.location.origin)}` : '';
  const cover = project.coverImage
    ? `<img class="detail-cover-image" src="../${escape(project.coverImage)}" alt="${escape(project.title)}" fetchpriority="high">`
    : /\.(mp4|webm|ogg)(\?.*)?$/i.test(String(project.video || ''))
      ? `<video class="project-video" src="../${escape(project.video)}" controls controlslist="nodownload" autoplay muted playsinline preload="metadata" aria-label="${escape(project.title)} video"></video>`
    : videoId
      ? `<iframe class="project-video-frame" src="https://www.youtube.com/embed/${videoId}?rel=0${playerOrigin}" title="${escape(project.title)} video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin" allowfullscreen></iframe>`
    : `<div class="detail-cover-placeholder tone-${escape(project.tone || 'pink')}"><span aria-hidden="true">${escape(project.mark || '✳')}</span><small>EXAMPLE PROJECT — REPLACE WITH YOUR ARTWORK</small></div>`;
  const gallery = (project.gallery || []).map((entry, index) => {
    const src = typeof entry === 'string' ? entry : entry.src;
    const alt = typeof entry === 'string' ? `${project.title} — image ${index + 1}` : (entry.alt || project.title);
    return `<button class="detail-gallery-item" type="button" data-lightbox-image data-src="../${escape(src)}"><img src="../${escape(src)}" alt="${escape(alt)}" loading="lazy"></button>`;
  }).join('');
  const playLink = project.playLink
    ? `<a class="game-play-link" href="${escape(project.playLink)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▶</span> Play</a>`
    : '';

  let videoSection = '';
  if (project.video) {
    const url = String(project.video);
    if (/\.(mp4|webm)(\?.*)?$/i.test(url) || youtubeId(url)) {
      videoSection = '';
    } else {
      videoSection = `<section class="detail-section"><p class="eyebrow">VIDEO SHOWCASE</p><div class="video-poster tone-${escape(project.tone || 'pink')}"><span aria-hidden="true">▷</span><small>HOSTED VIDEO</small></div><button class="pill-link" data-open-video="${escape(url)}" data-embed-video type="button">Open video ↗</button></section>`;
    }
  }

  root.innerHTML = `
    <div class="page-kicker"><a href="../index.html">HOME</a><span>／</span> <a href="${escape(project.category === 'illustration' ? 'illustration.html' : project.category === 'animation' ? 'animation.html' : 'gamedev.html')}">${escape(project.category.toUpperCase())}</a></div>
    <section class="detail-heading"><p class="eyebrow">${escape(project.type)} · ${escape(project.year)}</p><h1>${escape(project.title)}<span class="heading-dot">.</span></h1></section>
    <div class="detail-cover">${cover}</div>
    <div class="detail-columns"><section class="detail-section"><h2>About this project</h2>${description}</section><aside class="project-facts"><h2>Project notes</h2><dl><dt>Year</dt><dd>${escape(project.year)}</dd><dt>Category</dt><dd>${escape(project.type)}</dd>${project.genre ? `<dt>Genre</dt><dd>${escape(project.genre)}</dd>` : ''}${project.engine ? `<dt>Engine</dt><dd>${escape(project.engine)}</dd>` : ''}<dt>My role</dt><dd>${(project.role || []).map(escape).join(', ') || 'Details coming soon.'}</dd><dt>Software</dt><dd>${(project.software || []).map(escape).join(', ') || 'Details coming soon.'}</dd></dl>${playLink}</aside></div>
    ${gallery ? `<section class="detail-section"><h2>${['video-retrynow', 'video-kinsei', 'video-tenshisama', 'video-candy', 'video-commission01', 'video-commission02', 'video-commission', 'video-shoudai', 'video-motion'].includes(project.id) ? 'Production Process' : project.category === 'gamedev' ? 'Screenshots & artwork' : 'Gallery'}</h2>${project.category === 'gamedev' ? `<div class="game-gallery-shell"><button class="game-gallery-arrow" type="button" data-gallery-scroll="prev" aria-label="Scroll screenshots left">‹</button><div class="detail-gallery detail-gallery--carousel" tabindex="0" aria-label="Project images">${gallery}</div><button class="game-gallery-arrow" type="button" data-gallery-scroll="next" aria-label="Scroll screenshots right">›</button></div>` : `<div class="detail-gallery${['video-retrynow', 'video-kinsei', 'video-tenshisama', 'video-candy', 'video-commission01', 'video-commission02', 'video-commission', 'video-shoudai', 'video-motion'].includes(project.id) ? ' detail-gallery--process' : ''}" tabindex="0" aria-label="Project images">${gallery}</div>`}</section>` : ''}
    ${videoSection}
    <section class="detail-section"><p class="eyebrow">THANK YOU</p><h2>Credits</h2>${list(project.credits)}</section>`;
  document.title = `${project.title} — My Creative Universe`;

  const galleryTrack = root.querySelector('.detail-gallery--carousel');
  if (galleryTrack) {
    root.querySelectorAll('[data-gallery-scroll]').forEach((button) => {
      button.addEventListener('click', () => {
        const item = galleryTrack.querySelector('.detail-gallery-item');
        const styles = getComputedStyle(galleryTrack);
        const gap = parseFloat(styles.gap || styles.columnGap) || 0;
        const distance = item ? item.getBoundingClientRect().width + gap : galleryTrack.clientWidth * 0.8;
        galleryTrack.scrollBy({ left: button.dataset.galleryScroll === 'next' ? distance : -distance, behavior: 'smooth' });
      });
    });
  }
})();
