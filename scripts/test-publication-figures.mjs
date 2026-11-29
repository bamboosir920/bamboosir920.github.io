import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const code = fs.readFileSync('assets/js/publication-figures.js', 'utf8');
function setup(supported = true) {
  const node = () => ({events: {}, attributes: {}, addEventListener(name, handler) { this.events[name] = handler; }, setAttribute(name, value) { this.attributes[name] = value; }});
  const image = {};
  const title = {};
  const paperLink = {};
  const heading = {textContent: 'Research & discovery', href: 'https://example.org/paper'};
  const link = {...node(), href: 'https://example.org/figure.png',
    closest: () => ({querySelector: () => heading}),
    querySelector: () => ({alt: 'Method overview'}),
    focus(options) { this.focused = true; this.preventScroll = options.preventScroll; }};
  const bodyClasses = new Set();
  const dialog = {...node(), id: 'publication-figure-dialog', open: false,
    querySelector: selector => selector === 'img' ? image : selector === 'h2' ? title : paperLink,
    getBoundingClientRect: () => ({left: 20, top: 20, right: 500, bottom: 400}),
    close() { this.open = false; this.events.close(); }};
  if (supported) dialog.showModal = function () { this.open = true; };
  vm.runInNewContext(code, {document: {
    getElementById: () => dialog,
    querySelectorAll: () => [link],
    body: {classList: {add: name => bodyClasses.add(name), remove: name => bodyClasses.delete(name)}}
  }});
  const click = (extra = {}) => {
    const event = {button: 0, preventDefault() { this.prevented = true; }, ...extra};
    link.events.click(event);
    return event;
  };
  return {dialog, image, title, paperLink, link, bodyClasses, click};
}

const state = setup();
assert.equal(state.link.attributes['aria-haspopup'], 'dialog');
assert.equal(state.link.attributes['aria-controls'], state.dialog.id);
for (const modifier of [{button: 1}, {ctrlKey: true}, {metaKey: true}, {shiftKey: true}, {altKey: true}]) {
  assert(!state.click(modifier).prevented, 'Modified clicks retain their native link behavior');
  assert(!state.dialog.open);
}
assert(state.click().prevented);
assert(state.dialog.open);
assert.equal(state.image.src, state.link.href);
assert.equal(state.image.alt, 'Method overview');
assert.equal(state.title.textContent, 'Research & discovery');
assert.equal(state.paperLink.href, 'https://example.org/paper');
assert(state.bodyClasses.has('has-publication-dialog'));
state.dialog.events.click({target: state.image, clientX: 0, clientY: 0});
assert(state.dialog.open, 'Clicking image content must not dismiss the dialog');
state.dialog.events.click({target: state.dialog, clientX: 25, clientY: 25});
assert(state.dialog.open, 'Clicking inner dialog padding must not dismiss it');
state.dialog.events.click({target: state.dialog, clientX: 0, clientY: 0});
assert(!state.dialog.open, 'Clicking the backdrop dismisses the dialog');
assert(!state.bodyClasses.has('has-publication-dialog'));
assert(state.link.focused && state.link.preventScroll, 'Restore keyboard focus without scrolling');
state.click();
state.dialog.close();
assert(!state.bodyClasses.has('has-publication-dialog'), 'Native close also restores body scrolling');

const fallback = setup(false);
assert.equal(fallback.link.events.click, undefined, 'Unsupported browsers retain ordinary image links');
assert.equal(fallback.link.attributes['aria-haspopup'], undefined);
console.log('PASS: publication preview, modified clicks, backdrop closing, focus restoration and native-link fallback.');
