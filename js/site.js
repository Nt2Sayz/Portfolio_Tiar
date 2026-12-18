(() => {
  const current = document.body.dataset.section;
  const categoryBySection = { art: 'illustration', motion: 'animation', game: 'gamedev' };
  let section = current;
  if (current === 'project') {
    const id = new URLSearchParams(window.location.search).get('id');
    const item = (window.PORTFOLIO_PROJECTS || []).find((project) => project.id === id);
    section = item ? ({ illustration: 'art', animation: 'motion', gamedev: 'game' }[item.category]) : '';
  }
  const linkTarget = { home: 'top-home', about: 'top-about', art: 'top-art', motion: 'top-motion', game: 'top-game' }[section];
  if (linkTarget) document.querySelector(`.${linkTarget}`)?.setAttribute('aria-current', 'page');
  document.querySelectorAll('.footer-year').forEach((node) => { node.textContent = new Date().getFullYear(); });
  document.querySelectorAll('.wordmark').forEach((node) => {
    const logo = node.querySelector('.logo-placeholder');
    if (logo && window.PORTFOLIO_LOGO) {
      logo.innerHTML = `<img src="${window.PORTFOLIO_LOGO}" alt="Your Name">`;
      node.setAttribute('aria-label', 'Return to homepage');
    }
  });
})();
