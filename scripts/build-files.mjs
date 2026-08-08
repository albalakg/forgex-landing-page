import { mkdir, readdir, readFile, rm, writeFile, copyFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const assetsDir = join(root, 'assets');

await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, 'assets'), { recursive: true });

const rewrite = (text) => text.replaceAll('../assets/', 'assets/');

const html = rewrite(await readFile(join(root, 'files/index.html'), 'utf8'));
const css = rewrite(await readFile(join(root, 'files/style.css'), 'utf8'));

await writeFile(join(dist, 'index.html'), html);
await writeFile(join(dist, 'style.css'), css);

const refs = new Set(
  [...`${html}\n${css}`.matchAll(/assets\/([^"'?\s)#]+)/g)].map((m) => m[1]),
);

const missing = [];
for (const name of [...refs].sort()) {
  try {
    await copyFile(join(assetsDir, name), join(dist, 'assets', name));
  } catch {
    missing.push(name);
  }
}

const files = await readdir(join(dist, 'assets'));
console.log(`dist ready: index.html, style.css, ${files.length} assets`);
if (missing.length) {
  console.error('Missing assets:', missing.join(', '));
  process.exit(1);
}
