import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const SITE_URL = 'https://renvra-group.com';
const distDir = join(process.cwd(), 'dist');
const template = readFileSync(join(distDir, 'index.html'), 'utf-8');

const routes = [
  { path: '/', title: 'Renvra Group', description: 'Renvra Group takes a project-driven approach to talent solutions, connecting businesses across manufacturing, engineering and industrial sectors with exceptional expertise.' },
  { path: '/jobs', title: 'Jobs | Renvra Group', description: 'Browse manufacturing, engineering, industrial and automotive jobs across the UK.' },
  { path: '/specialisms', title: 'Our Specialisms | Renvra Group', description: 'Manufacturing, engineering, industrial and automotive recruitment.' },
  { path: '/employers', title: 'Employers | Renvra Group', description: 'Skilled, reference-checked talent for UK manufacturing, engineering, industrial and automotive employers.' },
  { path: '/blog', title: 'Blogs & Articles | Renvra Group', description: 'Practical hiring and career insight for manufacturing, engineering, industrial and automotive.' },
  { path: '/about', title: 'About Us | Renvra Group', description: 'Renvra Group is a specialist recruitment consultancy built around skilled trades.' },
];

const NAV = [
  ['About Us', '/about'],
  ['Our Specialisms', '/specialisms'],
  ['Employers', '/employers'],
  ['Blogs & Articles', '/blog'],
];
const H1 = {
  '/': 'Empowering Workforces Through Exceptional Talent',
  '/jobs': 'Jobs',
  '/specialisms': 'Our Specialisms',
  '/employers': 'Employers',
  '/blog': 'Blogs & Articles',
  '/about': 'About Renvra Group',
};
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Static outline of the page (site navigation, heading, summary) placed inside #root.
// Crawlers see real links and headings in the raw HTML; React replaces it on load.
function staticShell(route) {
  const heading = H1[route.path] || route.title.split(' | ')[0];
  const links = NAV.map(([label, href]) => `<a href="${href}">${esc(label)}</a>`).join('');
  return `<div class="prerender-shell" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">`
    + `<header><a href="/">Renvra Group</a><nav aria-label="Main">${links}</nav></header>`
    + `<main><h1>${esc(heading)}</h1><p>${esc(route.description)}</p></main></div>`;
}

function generatePage(route) {
  let html = template;
  const url = SITE_URL + route.path;

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`);
  html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${route.description}$2`);
  html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${route.title}$2`);
  html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${route.description}$2`);
  html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`);
  html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${route.title}$2`);
  html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${route.description}$2`);
  html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`);

  const navSchema = {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    name: NAV.map(n => n[0]),
    url: NAV.map(n => SITE_URL + n[1]),
  };

  const crumbs = [{ name: 'Home', url: SITE_URL }];
  if (route.path !== '/') {
    const label = route.title.split(' | ')[0];
    crumbs.push({ name: label, url });
  }
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  // Organization + WebSite schema is already in index.html; add navigation and breadcrumbs per page.
  const pageSchemas = [navSchema];
  if (route.path !== '/') pageSchemas.push(breadcrumbSchema);
  html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(pageSchemas)}</script>\n  </head>`);

  html = html.replace('<div id="root"></div>', `<div id="root">${staticShell(route)}</div>`);

  return html;
}

for (const route of routes) {
  const outDir = route.path === '/' ? distDir : join(distDir, route.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), generatePage(route));
  console.log(`Prerendered: ${route.path}`);
}

console.log('Prerendering complete.');
