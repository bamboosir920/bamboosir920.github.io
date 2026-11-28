/* Restrained progressive enhancement: section tracking, no hidden content. */
(() => {
  'use strict';
  const navigation = document.querySelector('.academic-nav');
  const header = document.querySelector('.masthead');
  if (!navigation || !header) return;

  const entries = Array.from(navigation.querySelectorAll('a[href*="#"]')).map(link => ({
    link, section: document.getElementById(new URL(link.href).hash.slice(1))
  })).filter(entry => entry.section);
  if (!entries.length) return;
  let pending = false;

  function update() {
    const boundary = header.getBoundingClientRect().bottom + 32;
    let active = entries[0];
    entries.forEach(entry => {
      if (entry.section.getBoundingClientRect().top <= boundary) active = entry;
    });
    entries.forEach(entry => {
      if (entry === active) entry.link.setAttribute('aria-current', 'location');
      else entry.link.removeAttribute('aria-current');
    });
    pending = false;
  }

  function scheduleUpdate() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }
  window.addEventListener('scroll', scheduleUpdate, {passive: true});
  window.addEventListener('resize', scheduleUpdate, {passive: true});
  window.addEventListener('hashchange', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  update();
})();
