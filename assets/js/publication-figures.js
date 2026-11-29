/* Progressive figure preview: ordinary image links still work without JS. */
(() => {
  'use strict';
  const dialog = document.getElementById('publication-figure-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const image = dialog.querySelector('img');
  const title = dialog.querySelector('h2');
  const paperLink = dialog.querySelector('.publication-figure-dialog__paper');
  let opener = null;

  document.querySelectorAll('[data-publication-figure]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', dialog.id);
    link.addEventListener('click', event => {
      // Preserve open-in-new-tab/window and other native modified clicks.
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const entry = link.closest('.publication-entry');
      const heading = entry.querySelector('h4 a');
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      title.textContent = heading.textContent;
      paperLink.href = heading.href;
      dialog.showModal();
      opener = link;
      document.body.classList.add('has-publication-dialog');
      event.preventDefault();
    });
  });

  dialog.addEventListener('close', () => {
    document.body.classList.remove('has-publication-dialog');
    if (opener) opener.focus({preventScroll: true});
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
})();
