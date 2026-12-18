(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const storage = {
    getItem(key) { try { return window.sessionStorage.getItem(key); } catch { return null; } },
    setItem(key, value) { try { window.sessionStorage.setItem(key, value); } catch {} },
    removeItem(key) { try { window.sessionStorage.removeItem(key); } catch {} }
  };
  const panels = document.querySelector('.transition-panels');
  let navigating = false;

  const playEntry = () => {
    if (!panels) return;
    const page = document.documentElement;
    page.classList.remove('is-leaving');
    page.classList.add('is-entering');
    void panels.offsetWidth;
    requestAnimationFrame(() => requestAnimationFrame(() => page.classList.remove('is-entering')));
  };

  if (storage.getItem('portfolio-transition') === 'enter' && panels) {
    storage.removeItem('portfolio-transition');
    playEntry();
  }

  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (navigating) { event.preventDefault(); return; }
    if (link.target || link.hasAttribute('download') || link.getAttribute('href').startsWith('#')) return;
    const destination = new URL(link.href, window.location.href);
    if (!['http:', 'https:', 'file:'].includes(destination.protocol)) return;
    const sameSite = destination.origin === window.location.origin || (destination.protocol === 'file:' && window.location.protocol === 'file:');
    if (!sameSite) return;
    if (destination.href === window.location.href) return;
    navigating = true;
    event.preventDefault();
    if (!panels) {
      window.location.assign(destination.href);
      return;
    }
    storage.setItem('portfolio-transition', 'enter');
    document.documentElement.classList.add('is-leaving');
    let finished = false;
    let fallbackTimer;
    const finishNavigation = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(fallbackTimer);
      window.location.assign(destination.href);
    };
    const finalPanel = panels.lastElementChild;
    finalPanel?.addEventListener('transitionend', (transitionEvent) => {
      const animatedProperty = reducedMotion ? 'opacity' : 'transform';
      if (transitionEvent.target === finalPanel && transitionEvent.propertyName === animatedProperty) finishNavigation();
    }, { once: true });
    fallbackTimer = window.setTimeout(finishNavigation, reducedMotion ? 260 : 520);
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) {
      document.documentElement.classList.remove('is-leaving');
      return;
    }
    storage.removeItem('portfolio-transition');
    playEntry();
    navigating = false;
  });
})();
