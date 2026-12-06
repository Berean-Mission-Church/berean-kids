// Copies dist/ to preview/ with relative links, so the built site can be
// opened as plain files or shared as a private preview. Not used on Vercel.
import { cpSync, readFileSync, writeFileSync, rmSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';

const src = 'dist', out = 'preview';
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

const pages = new Set();
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk(out);
for (const f of files) if (f.endsWith('.html')) pages.add('/' + relative(out, f).replace(/\.html$/, ''));

for (const f of files.filter((f) => f.endsWith('.html'))) {
  const depth = relative(out, dirname(f)).split('/').filter(Boolean).length;
  const up = '../'.repeat(depth);
  let html = readFileSync(f, 'utf8');
  html = html.replace(/(href|src|action)="(\/[^"]*)"/g, (m, attr, url) => {
    if (url.startsWith('//')) return m;
    const [path, hash = ''] = url.split('#');
    const h = hash ? '#' + hash : '';
    if (path === '/' || path === '') return `${attr}="${up}index.html${h}"`;
    if (pages.has(path)) return `${attr}="${up}${path.slice(1)}.html${h}"`;
    return `${attr}="${up}${path.slice(1)}${h}"`;
  });
  writeFileSync(f, html);
}
console.log(`preview/ ready: ${files.length} files`);
