// Native links and disclosure controls keep every core action usable without JavaScript.
const menu = document.querySelector('.mobile-menu');
const downloadOptions = document.querySelector('.download-options');

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  for (const disclosure of [menu, downloadOptions]) {
    if (!disclosure?.open) continue;
    disclosure.open = false;
    disclosure.querySelector('summary').focus();
  }
});
document.addEventListener('click', event => {
  for (const disclosure of [menu, downloadOptions]) {
    if (disclosure?.open && !disclosure.contains(event.target)) disclosure.open = false;
  }
  if (event.target.closest('.mobile-menu a')) menu.open = false;
});

// Preserve the current section when changing language; destination pages work independently.
for (const link of document.querySelectorAll('[data-language]')) {
  const base = link.getAttribute('href');
  const update = () => { link.href = base + window.location.hash; };
  update();
  window.addEventListener('hashchange', update);
}
