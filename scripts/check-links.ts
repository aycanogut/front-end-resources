import { readFileSync, writeFileSync } from 'node:fs';
import { topics } from '../lib/resources.ts';

const CONCURRENCY = 10;
const TIMEOUT_MS = 15_000;
const BLOCKED_STATUSES = [401, 403, 429];
const USER_AGENT = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';

// Expired domains are often bought by gambling sites that still answer with 200.
const HIJACK_WORDS = /casino|gokken|betting|sportsbook|slot gacor|poker|bahis|bóng đá/i;

type Result = { url: string; state: 'ok' | 'blocked' | 'moved' | 'hijacked' | 'broken'; detail: string };

const site = (url: string) => new URL(url).hostname.split('.').slice(-2).join('.');

function findHijackWord(html: string) {
  const title = html.match(/<title[^>]*>([^<]*)/i)?.[1] ?? '';
  const description = html.match(/<meta[^>]+name="description"[^>]*>/i)?.[0] ?? '';

  return `${title} ${description}`.match(HIJACK_WORDS)?.[0];
}

async function request(url: string): Promise<Result> {
  const response = await fetch(url, { headers: { 'user-agent': USER_AGENT }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  const html = await response.text();

  if (BLOCKED_STATUSES.includes(response.status)) return { url, state: 'blocked', detail: String(response.status) };
  if (!response.ok) return { url, state: 'broken', detail: String(response.status) };
  if (site(response.url) !== site(url)) return { url, state: 'moved', detail: response.url };

  const hijackWord = findHijackWord(html);
  if (hijackWord) return { url, state: 'hijacked', detail: `mentions "${hijackWord}"` };

  return { url, state: 'ok', detail: '200' };
}

async function check(url: string): Promise<Result> {
  try {
    const result = await request(url);
    if (result.state !== 'broken') return result;
  } catch {
    // Retried below: a single timeout is not enough to call a link broken.
  }

  try {
    return await request(url);
  } catch (error) {
    const { cause, message } = error as Error;
    return { url, state: 'broken', detail: (cause as NodeJS.ErrnoException)?.code ?? message };
  }
}

const queue = topics.flatMap(topic => topic.resources.map(resource => resource.url));
const results: Result[] = [];

await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (let url = queue.shift(); url; url = queue.shift()) results.push(await check(url));
  })
);

if (process.argv.includes('--write')) {
  const today = new Date().toISOString().slice(0, 10);
  const working = new Set(results.filter(result => result.state === 'ok').map(result => result.url));

  for (const { slug } of topics) {
    const file = new URL(`../content/resources/${slug}.json`, import.meta.url);
    const topic = JSON.parse(readFileSync(file, 'utf8'));

    for (const group of topic.groups) {
      for (const resource of group.resources) if (working.has(resource.url)) resource.checkedAt = today;
    }

    writeFileSync(file, `${JSON.stringify(topic, null, 2)}\n`);
  }
}

const list = (state: Result['state']) => results.filter(result => result.state === state).map(({ url, detail }) => `- ${url} (${detail})`);
const broken = list('broken');
const moved = list('moved');
const hijacked = list('hijacked');

if (hijacked.length > 0) console.log(`## Possibly hijacked\n\n${hijacked.join('\n')}\n`);

if (broken.length > 0) console.log(`## Broken\n\n${broken.join('\n')}\n`);
if (moved.length > 0) console.log(`## Redirects to another site\n\n${moved.join('\n')}\n`);

console.error(
  `${results.length} checked, ${broken.length} broken, ${moved.length} moved, ${hijacked.length} hijacked, ${list('blocked').length} blocked automated requests.`
);
process.exit(broken.length + moved.length + hijacked.length > 0 ? 1 : 0);
