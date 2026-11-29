import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const code = fs.readFileSync('assets/js/contribution-snake.js', 'utf8');
function setup(reduced = false, earlyFailure = false) {
  const node = () => ({dataset: {}, events: {}, addEventListener(event, callback) { this.events[event] = callback; }});
  const animated = {...node(), complete: earlyFailure, naturalWidth: earlyFailure ? 0 : 880, dataset: {fallback: '/images/animated.svg'}};
  const still = {...node(), dataset: {fallback: '/images/still.svg'}};
  const button = node();
  const motion = {...node(), matches: reduced};
  const figure = {...node(), querySelector(selector) {
    return selector === 'button' ? button : selector.includes('__animated') ? animated : still;
  }};
  vm.runInNewContext(code, {document: {querySelector: () => figure}, window: {matchMedia: () => motion}});
  return {figure, animated, still, button, motion};
}

let state = setup();
assert.equal(state.figure.dataset.playing, 'true');
assert.equal(state.animated.hidden, false);
assert.equal(state.still.hidden, true);
state.button.events.click();
assert.equal(state.figure.dataset.playing, 'false');
assert.equal(state.still.hidden, false);
assert.equal(state.button.textContent, 'Play animation');
state.button.events.click();
assert.equal(state.figure.dataset.playing, 'true');

state.motion.matches = true;
state.motion.events.change();
assert.equal(state.figure.dataset.playing, 'false');
assert.equal(state.button.hidden, true);
state = setup(true);
assert.equal(state.still.hidden, false, 'Reduced motion starts with a still graph');
assert.equal(state.animated.hidden, true);

state = setup(false, true);
assert.equal(state.animated.src, '/images/animated.svg', 'Recover from an early cached failure');
state.animated.events.error();
assert.equal(state.still.hidden, false);
assert.equal(state.button.hidden, true, 'Do not offer a broken animation');
state.still.events.error();
assert.equal(state.still.src, '/images/still.svg');
state.still.events.error();
assert.equal(state.figure.hidden, true, 'No broken image if both remote and local resources fail');

const animatedSvg = fs.readFileSync('images/github-contribution-grid-snake.svg', 'utf8');
const stillSvg = fs.readFileSync('images/github-contribution-grid.svg', 'utf8');
assert(animatedSvg.includes('@media(prefers-reduced-motion:reduce)'));
assert(stillSvg.includes('<style>*{animation:none!important}</style>'));
assert(!/<script|<foreignObject|onload=|href=/i.test(animatedSvg));
console.log('PASS: snake playback, reduced motion, early/late image fallback, and generated SVG safety.');
