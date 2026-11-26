(() => {
  const archive = document.querySelector('.publication-archive');
  if (!archive) return;

  // Direct publication links should reveal the full list, including deep links.
  const revealPublications = () => {
    if (window.location.hash === '#publications') archive.open = true;
  };
  revealPublications();
  window.addEventListener('hashchange', revealPublications);
  document.querySelectorAll('a[href="/#publications"], a[href="#publications"]').forEach(link => {
    link.addEventListener('click', () => { archive.open = true; });
  });

  // Printing must not omit papers that are collapsed on screen.
  let openBeforePrint = false;
  window.addEventListener('beforeprint', () => {
    openBeforePrint = archive.open;
    archive.open = true;
  });
  window.addEventListener('afterprint', () => {
    archive.open = openBeforePrint;
  });
})();
