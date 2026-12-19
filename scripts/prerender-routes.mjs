// Post-build: copy dist/index.html into dist/<route>/index.html for every
// app route, so the SPA works on plain static hosting without .htaccess.
import { mkdirSync, copyFileSync, readFileSync } from 'fs';
import { join } from 'path';

const routes = [
  'services',
  'web-development',
  'mobile-development',
  'portfolio',
  'contact',
  'about',
  'faqs',
  'licensing',
  'careers',
  'terms',
  'terms-and-conditions',
  'privacy',
  'privacy-policy',
  'allvideo-privacy',
];

// portfolio/:projectId — pull numeric ids from the data file
const data = readFileSync('src/data/portfolioProjects.js', 'utf8');
for (const m of data.matchAll(/id:\s*["']?([a-zA-Z0-9_-]+)/g)) {
  routes.push(`portfolio/${m[1]}`);
}

let count = 0;
for (const route of routes) {
  const dir = join('dist', route);
  mkdirSync(dir, { recursive: true });
  copyFileSync('dist/index.html', join(dir, 'index.html'));
  count++;
}
console.log(`Generated ${count} static route fallbacks in dist/`);
