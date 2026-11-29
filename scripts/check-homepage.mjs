import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const html = fs.readFileSync(path.join(root, '_site/index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, '_site/assets/css/main.css'), 'utf8');
const data = fs.readFileSync(path.join(root, '_data/publications.yml'), 'utf8');
const paperCount = [...data.matchAll(/^- title:/gm)].length;
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);

assert.equal(ids.length, new Set(ids).size, 'HTML IDs must be unique');
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'One primary identity heading');
assert.equal((html.match(/<head>/g) || []).length, 1, 'No nested document heads');
assert(!html.includes('<base'), 'Internal links must not inherit target=_blank');
assert(!html.includes('assets/js/main.min.js'), 'No legacy navigation script on the homepage');
assert(!html.includes('assets/js/career.js'), 'No obsolete archive script');
assert(!html.includes('<details'), 'All publications are visible without expanding an archive');
assert(!html.includes('work-card'), 'No duplicate project-card wall');
assert(!html.includes('career-hero'), 'No oversized marketing hero');

for (const match of html.matchAll(/\bhref="(?:\/)?#([^"]+)"/g)) {
  assert(ids.includes(match[1]), `Missing anchor: ${match[1]}`);
}
for (const match of html.matchAll(/\b(?:src|href)="(\/?(?:images\/|assets\/)[^"]+)"/g)) {
  assert(fs.existsSync(path.join(root, '_site', match[1].replace(/^\//, ''))), `Missing asset: ${match[1]}`);
}

const entries = [...html.matchAll(/<article class="publication-entry">([\s\S]*?)<\/article>/g)].map(match => match[1]);
assert.equal(entries.length, paperCount, 'Each publication appears exactly once');
for (const entry of entries) {
  assert(entry.includes('<img '), 'Every paper retains its figure');
  assert(entry.includes('<strong>Houcheng Su</strong>'), 'Author name stays bold');
  assert(entry.includes('>Paper</span></a>'), 'Every paper has its paper link');
  assert(entry.indexOf('publication-entry__venue-line') < entry.indexOf('<h4>'), 'Venue is placed above the title');
  assert(entry.includes('data-publication-figure'), 'Every illustration can be opened');
}
const withoutSuperscripts = html.replace(/<sup\b[^>]*>|<\/sup>/g, '');
for (const match of data.matchAll(/^  authors: "(.*)"$/gm)) {
  assert(withoutSuperscripts.includes(match[1].replace('Houcheng Su', '<strong>Houcheng Su</strong>')), 'Full author list and contribution markers preserved');
}
for (const match of data.matchAll(/^  url: "(.*)"$/gm)) {
  assert(html.includes(`href="${match[1]}"`), 'Paper URL preserved');
}
assert(entries[0].includes('BioMaster'));
assert(entries[1].includes('PopGenAgent') && entries[1].includes('Preprint'));
assert(entries[2].includes('SPAMO') && entries[2].includes('First author · Accepted 20 Nov 2026'));
assert(html.includes('August 2026 cover article'));
assert(html.includes('Cell Press') && html.includes('OpenCode'));
assert(html.includes('Equal contribution') && html.includes('Student first author') && html.includes('Corresponding author'));
assert.equal((html.match(/class="education-card(?:\s[^"]*)?"/g) || []).length, 3, 'All degrees remain');
assert.equal((html.match(/<li><time datetime="202[4567]">/g) || []).length, 12, 'All conference review entries remain');
assert(html.includes('Frontiers of Computer Science') && html.includes('The Journal of Supercomputing'));

let previous = -1;
for (const id of ['about-title', 'research', 'news', 'experience', 'publications', 'education', 'service', 'contact']) {
  const index = html.indexOf(`id="${id}"`);
  assert(index > previous, `Section order: ${id}`);
  previous = index;
}
assert(html.includes('id="selected-work"'), 'Keep existing project deep links working');
assert(html.includes('CCF 2026 directory (edition 7)'));
assert(html.includes('June 2028'));
assert(!/\{%|\{\{/.test(html), 'All Liquid expressions should be rendered');
assert(css.includes('.academic-nav') && css.includes('.publication-entry'));
assert(!css.includes('.work-card') && !css.includes('.career-hero'), 'Old presentation styles removed');
assert(html.includes('class="scholar-stats"') && html.includes('data-metric="citedby">353</dd>'));
assert(html.includes('data-metric="hindex">11</dd>') && html.includes('Updated <time'));
assert(html.includes('/assets/js/scholar-stats.js') && html.includes('/assets/js/academic.js'));
assert(css.includes('prefers-reduced-motion') && css.includes('aria-current'));
assert(html.includes('class="contribution-snake"') && html.includes('Pause animation'));
assert(html.includes('github-contributions/github-contribution-grid-snake.svg'));
assert(html.includes('education-card--hkust') && css.includes('background:#036'));
assert(html.includes('<dialog class="publication-figure-dialog"') && html.includes('method="dialog"'));
assert(html.includes('/assets/js/publication-figures.js'));
console.log(`PASS: ${paperCount} visible illustrated publications, author roles, metadata, education, reviewing, section order, anchors and local assets.`);
