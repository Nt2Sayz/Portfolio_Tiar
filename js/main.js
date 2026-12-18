const intro = document.querySelector('#intro');
const finishIntro = () => {
  try { sessionStorage.setItem('creative-universe-entered', 'yes'); } catch {}
  document.documentElement.classList.add('has-entered');
};

document.querySelector('#enter-button')?.addEventListener('click', finishIntro);
// Keep the opening screen skippable with the keyboard as well.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') finishIntro();
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    if (!document.documentElement.classList.contains('has-entered')) finishIntro();
  });
});
