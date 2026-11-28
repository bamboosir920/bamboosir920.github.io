/* Refresh public metrics without making visitors query Google Scholar. */
(() => {
  'use strict';
  const panel = document.querySelector('.scholar-stats');
  if (!panel) return;

  const key = `scholar-stats:${panel.dataset.scholarId}`;
  const fields = ['citedby', 'hindex'];
  let current = null;

  function valid(data) {
    if (!data || data.scholar_id !== panel.dataset.scholarId) return false;
    if (!fields.every(field => Number.isSafeInteger(data[field]) && data[field] >= 0)) return false;
    if (data.hindex ** 2 > data.citedby) return false;
    if (typeof data.updated !== 'string' || !/^\d{4}-\d{2}-\d{2}(?:T.*Z)?$/.test(data.updated)) return false;
    const date = Date.parse(data.updated);
    return Number.isFinite(date) && new Date(date).toISOString().slice(0, 10) === data.updated.slice(0, 10)
      && date <= Date.now() + 86400000;
  }

  function render(data) {
    if (!valid(data) || (current && Date.parse(data.updated) < Date.parse(current.updated))) return;
    current = data;
    fields.forEach(field => {
      panel.querySelector(`[data-metric="${field}"]`).textContent = data[field].toLocaleString('en-US');
    });
    const time = panel.querySelector('time');
    time.dateTime = data.updated;
    time.textContent = new Date(data.updated).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC'
    });
    const stale = Date.now() - Date.parse(data.updated) > 7 * 86400000;
    panel.dataset.stale = String(stale);
    panel.querySelector('.scholar-stats__updated').title = stale
      ? 'Last available snapshot. Automatic updates may be delayed; follow Google Scholar for current metrics.'
      : 'All-time metrics. A daily sync is scheduled; the last successful snapshot is kept if Scholar is unavailable.';
  }

  try { render(JSON.parse(document.getElementById('scholar-stats-snapshot').textContent)); } catch (_) { /* Static HTML remains available. */ }
  try { render(JSON.parse(localStorage.getItem(key))); } catch (_) { /* Storage is optional. */ }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  fetch(panel.dataset.endpoint, {signal: controller.signal, cache: 'no-cache', credentials: 'omit'})
    .then(response => {
      if (!response.ok) throw new Error('Statistics unavailable');
      return response.json();
    })
    .then(data => {
      render(data);
      if (current) {
        try { localStorage.setItem(key, JSON.stringify(current)); } catch (_) { /* Private mode may disable storage. */ }
      }
    })
    .catch(() => { /* Keep the dated, last-known-good snapshot; never replace it with zero. */ })
    .finally(() => clearTimeout(timeout));
})();
