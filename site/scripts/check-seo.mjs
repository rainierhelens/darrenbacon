import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = new URL('../dist/', import.meta.url);
const read = (file) => fs.readFileSync(new URL(file, dist), 'utf8');
const sitemap = read('sitemap-0.xml');
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
const previews = new Set();
let descriptions = 0;
assert(pages.some((page) => page.pathname === '/about/'), 'Missing About page');

for (const { pathname, href } of pages) {
  const html = read(pathname.slice(1) + 'index.html');
  assert(html.includes(`rel="canonical" href="${href}"`), pathname + ': canonical mismatch');
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert(image && html.includes(`name="twitter:image" content="${image}"`), pathname + ': missing social preview');
  assert(fs.existsSync(fileURLToPath(new URL(new URL(image).pathname.slice(1), dist))), pathname + ': missing preview file');
  if (['/', '/about/', '/art-direction/', '/concept/', '/brief/', '/contact/'].includes(pathname)) {
    assert(!previews.has(image), pathname + ': duplicate section preview');
    previews.add(image);
  }

  const person = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]))
    .find((entry) => entry['@type'] === 'Person');
  const subjects = person?.subjectOf ?? [];
  const body = html.slice(html.indexOf('<body'));
  for (const subject of subjects) {
    assert(body.includes(`href="${subject.url.replaceAll('&', '&amp;')}"`), pathname + ': missing press link ' + subject.url);
    assert.notEqual(subject['@type'], 'Event', pathname + ': press coverage must not list past events');
  }
  if (pathname === '/about/') {
    assert(subjects.some((item) => item['@type'] === 'CreativeWork'), 'Missing talks');
  }

  if (/^\/concept\/[^/]+\/$/.test(pathname)) {
    const items = [...body.matchAll(/<button[^>]*data-lightbox-item[^>]*>([\s\S]*?)<\/button>/g)];
    assert(items.length, pathname + ': empty gallery');
    for (const [, content] of items) {
      const label = content.match(/<(?:img|video)\b[^>]*?\s(?:alt|aria-label)="([^"]+)"/)?.[1];
      assert(label?.trim() && !/concept art \d+$/i.test(label), pathname + ': missing artwork description');
      descriptions++;
    }
  }
}

console.log(`Checked ${pages.length} pages and ${descriptions} artwork descriptions.`);
