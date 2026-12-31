// Saves every photo used by the site into /public, so it no longer depends on the old website.
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import ts from 'typescript';

const dir = 'src/app/core/data/';
const paths = new Set();
const toUrl = (code) => 'data:text/javascript,' + encodeURIComponent(code).replace(/'/g, '%27');
const compiled = new Map();

// Compile each data file in memory so the final image paths can be read from it.
async function load(name) {
  if (compiled.has(name)) return compiled.get(name);
  const source = await readFile(`${dir}${name}.ts`, 'utf8');
  let js = ts.transpileModule(source.replace(/ASSET_BASE = '[^']*'/, "ASSET_BASE = ''"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  for (const [match, dep] of js.matchAll(/from '\.\/([\w.-]+)'/g)) {
    js = js.replace(match, `from '${await load(dep)}'`);
  }
  compiled.set(name, toUrl(js));
  return compiled.get(name);
}

for (const file of await readdir(dir)) {
  const data = await import(await load(file.replace(/\.ts$/, '')));
  const text = JSON.stringify({ ...data });
  for (const p of text.match(/(assets|uploads)\/[^"]+\.(webp|jpe?g|png)/g) ?? []) paths.add(p);
}

let failed = 0;
for (const p of paths) {
  const res = await fetch('https://sportsmaninnplymouth.com/' + p);
  if (!res.ok) {
    console.error('FAILED', res.status, p);
    failed++;
    continue;
  }
  await mkdir(dirname('public/' + p), { recursive: true });
  await writeFile('public/' + p, Buffer.from(await res.arrayBuffer()));
}
console.log(`${paths.size - failed} of ${paths.size} images saved to /public.`);
if (!failed) console.log("Now set ASSET_BASE = '' in src/app/core/data/assets.ts");
