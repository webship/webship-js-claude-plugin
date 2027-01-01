const fs = require('fs');
const path = require('path');
const { Given, Then, AfterStep } = require('@cucumber/cucumber');

// A site in memory: no browser, no network.
const PAGES = {
  '/': 'Welcome to the tiny site',
  '/cart': 'Your cart',
  '/checkout': 'Checkout',
};

Given('I am on {string}', function (page) {
  this.page = page;
  this.text = PAGES[page] || '';
});

Then('I should see {string}', function (text) {
  if (!this.text.includes(text)) throw new Error(`The text "${text}" was not found on the page "${this.page}".`);
});

// What webship-js does on a failed step: a screenshot and the page's HTML.
AfterStep(function ({ result, pickle, pickleStep, gherkinDocument }) {
  if (result.status !== 'FAILED') return;
  const nodes = gherkinDocument.feature.children.flatMap((c) => (c.rule ? c.rule.children : [c]));
  const step = nodes.flatMap((c) => (c.scenario || c.background || { steps: [] }).steps).find((s) => pickleStep.astNodeIds.includes(s.id));
  const dir = path.join(process.cwd(), 'tests/screenshots');
  fs.mkdirSync(dir, { recursive: true });
  const base = `failed_20270101_120000.${path.basename(pickle.uri, '.feature')}.feature_${step.location.line}`;
  fs.writeFileSync(path.join(dir, `${base}.png`), 'png');
  fs.writeFileSync(path.join(dir, `${base}.html`), `<html><body>${this.text}</body></html>`);
});
