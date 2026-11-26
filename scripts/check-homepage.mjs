import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const html = fs.readFileSync(path.join(root, '_site/index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, '_site/assets/css/main.css'), 'utf8');
const behavior = fs.readFileSync(path.join(root, 'assets/js/career.js'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'HTML IDs must be unique');
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'One primary identity heading');
assert.equal((html.match(/<head>/g) || []).length, 1, 'No nested document heads');
assert(!html.includes('<base'), 'Internal links must not inherit target=_blank');
assert(!html.includes('assets/js/main.min.js'), 'Use native homepage interactions');

for (const match of html.matchAll(/\bhref="(?:\/)?#([^"]+)"/g)) {
  assert(ids.includes(match[1]), `Missing anchor: ${match[1]}`);
}
for (const match of html.matchAll(/\bsrc="((?:\/?images\/|assets\/)[^"]+)"/g)) {
  assert(fs.existsSync(path.join(root, '_site', match[1].replace(/^\//, ''))), `Missing asset: ${match[1]}`);
}

const paperCount = Number(html.match(/Browse all (\d+) publications/)[1]);
assert.equal((html.match(/<article class="publication-entry">/g) || []).length, paperCount);
assert.equal((html.match(/<article class="work-card(?: work-card--featured)?">/g) || []).length, 4);
const selected = html.slice(html.indexOf('id="selected-work"'), html.indexOf('id="research"'));
assert(selected.indexOf('BioMaster') < selected.indexOf('PopGenAgent'));
assert(selected.indexOf('PopGenAgent') < selected.indexOf('GenomeQA'));
assert(selected.indexOf('GenomeQA') < selected.indexOf('SPAMO'));
assert(selected.includes('Co-first author'));
assert(selected.includes('Co-author'));
assert(selected.includes('Preprint'));
assert(selected.includes('Accepted 20 Nov 2026'));

let previous = -1;
for (const id of ['about-title', 'experience', 'selected-work', 'research', 'news', 'publications', 'education', 'service', 'contact']) {
  const index = html.indexOf(`id="${id}"`);
  assert(index > previous, `Section order: ${id}`);
  previous = index;
}
assert(html.includes('CCF 2026 directory (edition 7)'));
assert(html.includes('Expected graduation'));
assert(html.includes('June 2028'));
assert(!/\{%|\{\{/.test(html), 'All Liquid expressions should be rendered');
assert(css.includes('.career-hero') && css.includes('.selected-work-grid'));

const events = {};
const clicks = [];
const archive = { open: false };
const windowStub = { location: { hash: '' }, addEventListener: (event, listener) => { events[event] = listener; } };
vm.runInNewContext(behavior, {
  window: windowStub,
  document: {
    querySelector: () => archive,
    querySelectorAll: () => [{ addEventListener: (_event, listener) => clicks.push(listener) }],
  },
});
assert.equal(archive.open, false);
events.beforeprint();
assert.equal(archive.open, true, 'Printing reveals the full archive');
events.afterprint();
assert.equal(archive.open, false, 'Printing restores the prior state');
windowStub.location.hash = '#publications';
events.hashchange();
assert.equal(archive.open, true, 'Deep links reveal publications');
archive.open = false;
clicks[0]();
assert.equal(archive.open, true, 'Navigation reveals publications');
events.beforeprint();
events.afterprint();
assert.equal(archive.open, true, 'An open archive stays open after printing');
console.log(`PASS: ${paperCount} publications, 4 selected projects, section order, anchors, assets, metadata and archive interactions.`);
