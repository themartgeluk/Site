import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const read = (file) => readFileSync(resolve(root, file), 'utf8');
const html = read('index.html');

assert.match(html, /assets\/css\/main\.css/, 'HTML must load the stylesheet entry point');
for (const file of ['assets/js/products.js', 'assets/js/store.js', 'assets/js/ui.js']) {
  assert.ok(html.includes(file), `HTML must load ${file}`);
  new Function(read(file));
}
assert.doesNotMatch(html, /<iframe\b/i, 'The storefront must not be an iframe');
assert.doesNotMatch(html, /http-equiv\s*=\s*["']refresh/i, 'The storefront must not use a meta refresh');

const entry = read('assets/css/main.css');
const imports = [...entry.matchAll(/@import\s+url\(["']?([^"')]+)["']?\)/g)].map((match) => match[1]);
assert.ok(imports.length >= 1, 'The CSS entry point should import component stylesheets');
for (const file of imports) {
  const resolved = resolve(root, 'assets/css', file);
  assert.ok(existsSync(resolved), `Missing imported stylesheet: ${file}`);
}

console.log('Smoke check passed: HTML references, CSS imports and JavaScript syntax are valid.');
