import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(siteRoot, 'dist');
const site = 'https://www.darrenbacon.com';

/**
 * GitHub Pages serves the built files as-is. It already 301s a directory
 * (`/about` → `/about/`) but it has no redirect config for a real file, so
 * `/about.html` cannot be an HTTP 301. A 0-second meta refresh is the
 * permanent redirect Google documents for that case. Astro's own `redirects`
 * option cannot be used here: it would replace `path/index.html` with a
 * redirect back to itself.
 *
 * `pages` are slashless aliases of routes that exist as directories.
 * `legacy` are root HTML files from the pre-Astro site. They are not routes
 * anymore; `art-direction-samples.html` and `game-dev.html` would otherwise 404.
 */
const pages = [
  'about',
  'contact',
  'brief',
  'art-direction',
  'art-direction/halo',
  'art-direction/deadrop',
  'art-direction/marathon',
  'concept',
  'concept/halo',
  'concept/destiny',
  'concept/disney',
  'concept/deadrop',
  'concept/other',
];

const legacy = [
  { file: 'art-direction-samples.html', target: '/art-direction/' },
  { file: 'game-dev.html', target: '/art-direction/' },
];

/**
 * Old concept galleries were one page with `?gallery=HALO`. Run before the
 * meta refresh so those links land on the matching gallery.
 */
const conceptGalleryScript = `<script>
(function () {
  var gallery = new URLSearchParams(location.search).get('gallery');
  if (!gallery) return;
  var slug = gallery.toLowerCase();
  var pages = { halo: 1, destiny: 1, disney: 1, deadrop: 1, other: 1 };
  if (pages[slug]) location.replace('/concept/' + slug + '/');
})();
</script>`;

function redirectDocument(targetPath, { preserveConceptGallery = false } = {}) {
  const absolute = new URL(targetPath, `${site}/`).href;
  const galleryScript = preserveConceptGallery ? `${conceptGalleryScript}\n` : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved</title>
<link rel="canonical" href="${absolute}">
${galleryScript}<meta http-equiv="refresh" content="0; url=${absolute}">
</head>
<body>
<p>This page has moved permanently to <a href="${targetPath}">${absolute}</a>.</p>
</body>
</html>
`;
}

function targetIndex(targetPath) {
  const rel = targetPath.replace(/^\/|\/$/g, '');
  return rel ? path.join(dist, rel, 'index.html') : path.join(dist, 'index.html');
}

if (!fs.existsSync(dist)) {
  console.warn(`[write-slash-redirects] Dist not found: ${dist}`);
  process.exit(0);
}

for (const page of pages) {
  const target = `/${page}/`;
  const file = path.join(dist, `${page}.html`);
  const index = path.join(dist, page, 'index.html');
  if (!fs.existsSync(index)) {
    console.warn(`[write-slash-redirects] Skip ${page} — missing ${index}`);
    continue;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, redirectDocument(target, { preserveConceptGallery: page === 'concept' }));
  console.log(`[write-slash-redirects] ${path.relative(dist, file)} → ${target}`);
}

for (const { file: name, target } of legacy) {
  const index = targetIndex(target);
  if (!fs.existsSync(index)) {
    console.warn(`[write-slash-redirects] Skip ${name} — missing ${index}`);
    continue;
  }
  const file = path.join(dist, name);
  fs.writeFileSync(file, redirectDocument(target));
  console.log(`[write-slash-redirects] ${name} → ${target}`);
}

const aboutFile = path.join(dist, 'about.html');
const aboutHtml = fs.existsSync(aboutFile) ? fs.readFileSync(aboutFile, 'utf8') : '';
if (
  !aboutHtml.includes('http-equiv="refresh" content="0; url=https://www.darrenbacon.com/about/"') ||
  !aboutHtml.includes('rel="canonical" href="https://www.darrenbacon.com/about/"')
) {
  console.error('[write-slash-redirects] /about.html is not a permanent redirect to /about/.');
  process.exit(1);
}
