(() => {
  const protectVideo = (video) => {
    video.setAttribute('controlsList', 'nodownload');
    video.setAttribute('disablePictureInPicture', '');
    video.setAttribute('draggable', 'false');
  };

  document.querySelectorAll('video').forEach(protectVideo);
  new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach((node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches('video')) protectVideo(node);
    node.querySelectorAll?.('video').forEach(protectVideo);
  }))).observe(document.documentElement, { childList: true, subtree: true });

  document.addEventListener('contextmenu', (event) => {
    if (event.target.closest('img, video')) event.preventDefault();
  });
  document.addEventListener('dragstart', (event) => {
    if (event.target.closest('img, video')) event.preventDefault();
  });
})();
