/* A still graph is the no-JS / reduced-motion default; controls stay optional. */
(() => {
  'use strict';
  const figure = document.querySelector('.contribution-snake');
  if (!figure) return;
  const animated = figure.querySelector('.contribution-snake__animated');
  const still = figure.querySelector('.contribution-snake__still');
  const toggle = figure.querySelector('button');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches;
  let unavailable = false;

  function render() {
    const running = !paused && !motion.matches && !unavailable;
    animated.hidden = !running;
    still.hidden = running;
    toggle.textContent = running ? 'Pause animation' : 'Play animation';
    toggle.hidden = motion.matches || unavailable;
    figure.dataset.playing = String(running);
  }

  [animated, still].forEach(image => {
    function fallback() {
      if (image.dataset.fallback) {
        const fallback = image.dataset.fallback;
        delete image.dataset.fallback;
        image.src = fallback;
      } else if (image === animated) {
        unavailable = true;
        render();
      } else {
        figure.hidden = true; // Keep the page clean if even the bundled image is unavailable.
      }
    }
    image.addEventListener('error', fallback);
    // A cached network failure may happen before this deferred script runs.
    if (image.complete && image.naturalWidth === 0) fallback();
  });
  toggle.addEventListener('click', () => { paused = !paused; render(); });
  motion.addEventListener('change', () => { paused = motion.matches; render(); });
  render();
})();
