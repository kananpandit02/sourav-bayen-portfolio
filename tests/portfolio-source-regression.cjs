const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const pages = ['index','education','teaching','awards','research','gallery','cv'];
for (const p of pages) {
  const html = read(p + '.html');
  assert.equal((html.match(/class="sba-nav-link"/g) || []).length, 1, p + ': Academy navigation');
  assert.ok(html.includes('index.html#sb-academy') || html.includes('https://sb-academy-official.netlify.app/en'), p + ': Academy destination');
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const u = m[1].split(/[?#]/)[0];
    if (!u || /^(?:[a-z]+:|\/\/)/i.test(u)) continue;
    assert.ok(fs.existsSync(path.resolve(root, u.replace(/^\/+/, ''))), p + ': missing local asset ' + u);
  }
}
const home = read('index.html');
for (const id of ['sb-academy','sba-experience','sba-teaser','sba-play','sba-sound','sba-volume']) assert.ok(home.includes('id="' + id + '"'), id);
const items = JSON.parse(read('announcements.json')).announcements;
assert.ok(Array.isArray(items));
assert.equal(new Set(items.map(x => x.id)).size, items.length);
for (const item of items) {
  assert.equal(typeof item.active, 'boolean');
  assert.equal(typeof item.title, 'string');
  assert.equal(typeof item.id, 'string');
}
assert.ok(fs.statSync(path.join(root,'assets/sb-academy-trailer.mp3')).size > 0);
assert.ok(read('_headers').includes('X-Content-Type-Options: nosniff'));
console.log('Portfolio source regression passed');
