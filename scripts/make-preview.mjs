import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const assetDir = path.join(dist, 'assets');
const mimeTypes = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function assetKey(filename) {
  return './' + path.relative(dist, filename).split(path.sep).join('/');
}

async function dataURL(filename) {
  const bytes = await readFile(filename);
  return (
    'data:' +
    mimeTypes[path.extname(filename)] +
    ';base64,' +
    bytes.toString('base64')
  );
}

async function collectAssets(directory, output) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) await collectAssets(filename, output);
    else if (mimeTypes[path.extname(filename)])
      output[assetKey(filename)] = await dataURL(filename);
  }
}

function inlineJSON(value) {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}

const assets = {};
await collectAssets(assetDir, assets);
const files = await readdir(assetDir);
const js = files.filter((name) => name.endsWith('.js'));
const css = files.filter((name) => name.endsWith('.css'));
if (js.length !== 1 || css.length !== 1)
  throw new Error(
    'A prévia precisa de um único bundle JS e um CSS em dist/assets.',
  );

// O HTML usa o mesmo build do site. Cada imagem ou fonte é incorporada uma única vez.
const stylesheet = (
  await readFile(path.join(assetDir, css[0]), 'utf8')
).replace(/url\(([^)]+)\)/g, (match, value) => {
  const url = value.trim().replace(/^['"]|['"]$/g, '');
  if (/^(data:|https?:|#)/.test(url)) return match;
  const filename = url.startsWith('/')
    ? path.join(dist, url)
    : path.resolve(assetDir, url);
  const key = assetKey(filename);
  if (!assets[key]) throw new Error('Recurso CSS ausente: ' + url);
  return 'url("' + key + '")';
});

const script = (await readFile(path.join(assetDir, js[0]), 'utf8')).replace(
  /<\/script/gi,
  '<\\/script',
);
const favicon = await dataURL(path.join(dist, 'favicon.png'));
const startup = [
  '<script>',
  'globalThis.__CATALOGO_ASSETS__=' + inlineJSON(assets) + ';',
  'const css=' + inlineJSON(stylesheet) + ';',
  'const style=document.createElement("style");',
  'style.textContent=css.replace(/url\\("\\.\\/assets\\/[^"]+"\\)/g, value => "url(" + globalThis.__CATALOGO_ASSETS__[value.slice(5,-2)] + ")");',
  'document.head.appendChild(style);',
  '</script>',
  '<script type="module">' + script + '</script>',
].join('\n');

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const html = template
  .replace(/\s*<script\b[^>]*\bsrc="[^"]+"[^>]*><\/script>/g, '')
  .replace(/\s*<link\b[^>]*rel="stylesheet"[^>]*>/g, '')
  .replace(/href="(?:\.\/)?favicon\.png"/, () => 'href="' + favicon + '"')
  .replace('</body>', () => startup + '\n</body>');
await writeFile(path.join(root, 'previa.html'), html);
console.log(
  'previa.html gerada (' +
    (Buffer.byteLength(html) / 1024 / 1024).toFixed(1) +
    ' MB).',
);
