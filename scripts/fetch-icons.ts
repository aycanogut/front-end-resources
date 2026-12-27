import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { allResources } from '../lib/resources.ts';

const CONCURRENCY = 10;
const TIMEOUT_MS = 10_000;
const EXTENSIONS = { '89504e47': 'png', ffd8ffe0: 'jpg', ffd8ffe1: 'jpg' } as Record<string, string>;

const folder = new URL('../public/icons/', import.meta.url);
const hosts = [...new Set(allResources.map(resource => new URL(resource.url).hostname))].sort();
const missing: string[] = [];

const toHost = (file: string) => file.replace(/\.(png|jpg)$/, '');

mkdirSync(folder, { recursive: true });

for (const file of readdirSync(folder)) {
  if (process.argv.includes('--all') || !hosts.includes(toHost(file))) rmSync(new URL(file, folder));
}

const existing = new Set(readdirSync(folder).map(toHost));
const queue = hosts.filter(host => !existing.has(host));

async function download(host: string) {
  const response = await fetch(`https://www.google.com/s2/favicons?domain=${host}&sz=64`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  const image = Buffer.from(await response.arrayBuffer());
  const extension = EXTENSIONS[image.subarray(0, 4).toString('hex')];
  if (!response.ok || !extension) throw new Error(`No icon (${response.status})`);

  writeFileSync(new URL(`${host}.${extension}`, folder), image);
}

await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (let host = queue.shift(); host; host = queue.shift()) {
      try {
        await download(host);
      } catch (error) {
        missing.push(`${host}: ${(error as Error).message}`);
      }
    }
  })
);

const files = readdirSync(folder).sort();
writeFileSync(new URL('../content/icons.json', import.meta.url), `${JSON.stringify(files, null, 2)}\n`);

if (missing.length > 0) console.log(missing.join('\n'));
console.log(`${files.length} of ${hosts.length} sites have an icon.`);
