import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const code = fs.readFileSync('assets/js/scholar-stats.js', 'utf8');
const seed = JSON.parse(fs.readFileSync('_data/scholar.json', 'utf8'));
const now = Date.parse('2026-11-28T20:00:00Z');
class Clock extends Date { static now() { return now; } }

async function run({remote, cached, offline = false, storageBlocked = false} = {}) {
  const nodes = {citedby: {}, hindex: {}, time: {}, status: {}};
  const panel = {
    dataset: {scholarId: seed.scholar_id, endpoint: 'https://example.invalid/stats.json'},
    querySelector(selector) {
      if (selector === 'time') return nodes.time;
      if (selector === '.scholar-stats__updated') return nodes.status;
      return nodes[selector.match(/data-metric="(.*?)"/)[1]];
    }
  };
  let saved;
  let timer;
  let request;
  vm.runInNewContext(code, {
    Date: Clock, AbortController,
    document: {
      querySelector: () => panel,
      getElementById: () => ({textContent: JSON.stringify(seed)})
    },
    localStorage: {
      getItem: () => { if (storageBlocked) throw new Error('Disabled'); return JSON.stringify(cached ?? null); },
      setItem: (_, value) => { if (storageBlocked) throw new Error('Disabled'); saved = JSON.parse(value); }
    },
    setTimeout: (_, ms) => { timer = ms; return 1; }, clearTimeout: () => {},
    fetch: async (url, options) => {
      request = {url, options};
      if (offline) throw new Error('Offline');
      return {ok: remote !== undefined, json: async () => remote};
    }
  });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(timer, 8000, 'Network requests must time out');
  assert.equal(request.options.credentials, 'omit', 'Only public, unauthenticated data');
  return {nodes, panel, saved};
}

const fresh = {...seed, citedby: 360, hindex: 12, updated: '2026-11-28T12:00:00Z'};
let result = await run({remote: fresh});
assert.equal(result.nodes.citedby.textContent, '360');
assert.equal(result.nodes.hindex.textContent, '12');
assert.equal(result.nodes.time.dateTime, fresh.updated);
assert.equal(result.saved.citedby, 360);

for (const options of [
  {offline: true}, {storageBlocked: true}, {remote: null}, {remote: {...fresh, hindex: null}},
  {remote: {...fresh, citedby: -1}}, {remote: {...fresh, citedby: '360'}},
  {remote: {...fresh, scholar_id: 'another-author'}}, {remote: {...fresh, updated: 'not-a-date'}},
  {remote: {...fresh, updated: '2030-01-01'}}, {remote: {...fresh, updated: '2026-11-20'}},
  {remote: {...fresh, updated: '2026-02-30'}},
  {remote: {...fresh, citedby: 1, hindex: 12}}
]) {
  result = await run(options);
  assert.equal(result.nodes.citedby.textContent, '353', `Keep fallback: ${JSON.stringify(options)}`);
  assert.equal(result.nodes.hindex.textContent, '11');
  assert.equal(result.nodes.time.dateTime, seed.updated);
}
result = await run({offline: true, cached: fresh});
assert.equal(result.nodes.citedby.textContent, '360', 'Use a newer offline cache');
result = await run({cached: fresh, remote: seed});
assert.equal(result.nodes.citedby.textContent, '360', 'Older server data cannot replace a newer cache');
result = await run({remote: {...fresh, citedby: 0, hindex: 0}});
assert.equal(result.nodes.citedby.textContent, '0', 'A genuinely validated zero is not treated as missing');
console.log('PASS: Scholar update, fallback, timeout, private mode, cache freshness, identity and metric validation.');
