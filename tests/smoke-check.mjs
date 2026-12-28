import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const read = (file) => readFileSync(resolve(root, file), 'utf8');
const html = read('index.html');

const scripts = [
  'assets/js/products.js',
  'assets/js/catalog.js',
  'assets/js/categories.js',
  'assets/js/product-details.js',
  'assets/js/catalog-extended.js',
  'assets/js/store.js',
  'assets/js/ui.js'
];
let previousPosition = -1;
for (const file of scripts) {
  const position = html.indexOf(file);
  assert.ok(position > previousPosition, `Script must be loaded in dependency order: ${file}`);
  previousPosition = position;
  assert.ok(existsSync(resolve(root, file)), `Missing script: ${file}`);
  new Function(read(file));
}

assert.match(html, /assets\/css\/main\.css/, 'HTML must load the stylesheet entry point');
assert.match(html, /assets\/css\/visual-fidelity\.css/, 'HTML must load the storefront visual reconstruction stylesheet');
assert.ok(existsSync(resolve(root, 'assets/css/visual-fidelity.css')), 'Missing visual reconstruction stylesheet');
assert.match(read('assets/css/visual-fidelity.css'), /\.hero-art\{display:flex!important\}/, 'The homepage campaign artwork must be visible');
assert.doesNotMatch(html, /<iframe\b/i, 'The storefront must not be an iframe');
assert.doesNotMatch(html, /http-equiv\s*=\s*["']refresh/i, 'The storefront must not use a meta refresh');
assert.match(read('assets/js/products.js'), /const href='\?product='/, 'Featured products must link to local product routes');

const cssEntry = read('assets/css/main.css');
const imports = [...cssEntry.matchAll(/@import\s+url\(["']?([^"')]+)["']?\)/g)].map((match) => match[1]);
assert.ok(imports.length >= 1, 'The CSS entry point should import component stylesheets');
for (const file of imports) {
  const resolved = resolve(root, 'assets/css', file);
  assert.ok(existsSync(resolved), `Missing imported stylesheet: ${file}`);
}

console.log('Smoke check passed: script order, JavaScript syntax, CSS imports, standalone rendering and local product routing are valid.');
