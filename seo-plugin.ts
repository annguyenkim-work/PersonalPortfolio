import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { CASE_STUDIES, FAQ_ITEMS } from './src/data/siteContent.ts';
import { getPageSeoMeta, parsePathToRoute } from './src/router.ts';

const ROUTES = [
  '/',
  '/du-an',
  ...CASE_STUDIES.map((study) => `/du-an/${study.id}`),
  '/dich-vu',
  '/ho-so',
  '/lien-he',
];

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const faqJsonLd = () =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }).replace(/</g, '\\u003c');

function renderRoute(template: string, route: string, siteUrl: string): string {
  const seo = getPageSeoMeta(parsePathToRoute(route));
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);

  const setContent = (html: string, key: string, value: string) => {
    const pattern = new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`);
    if (!pattern.test(html)) throw new Error(`seo-plugin: meta "${key}" not found in index.html`);
    return html.replace(pattern, (_match, open, close) => `${open}${value}${close}`);
  };

  let html = template.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`);
  html = setContent(html, 'description', description);
  html = setContent(html, 'og:title', title);
  html = setContent(html, 'og:description', description);
  html = setContent(html, 'twitter:title', title);
  html = setContent(html, 'twitter:description', description);

  const extraTags: string[] = [];
  if (siteUrl) {
    const url = escapeHtml(`${siteUrl}${route}`);
    const image = escapeHtml(`${siteUrl}/og-image.jpg`);
    html = setContent(html, 'og:image', image);
    html = setContent(html, 'twitter:image', image);
    extraTags.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`);
  }
  if (route === '/dich-vu') {
    extraTags.push(`<script type="application/ld+json">${faqJsonLd()}</script>`);
  }
  return html.replace('</head>', () => `${extraTags.map((tag) => `  ${tag}\n`).join('')}  </head>`);
}

/** Writes one static HTML file per route (for link previews and crawlers), plus robots.txt and sitemap.xml. */
export function seoPlugin(siteUrl: string): Plugin {
  let outDir = '';
  return {
    name: 'static-route-seo',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    writeBundle() {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const write = (file: string, content: string) => {
        const target = path.join(outDir, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, content);
      };

      for (const route of ROUTES) {
        const html = renderRoute(template, route, siteUrl);
        if (route === '/') {
          write('index.html', html);
        } else {
          // Both layouts, so that "/du-an" resolves without a redirect rule on common static hosts.
          write(`${route.slice(1)}.html`, html);
          write(`${route.slice(1)}/index.html`, html);
        }
      }

      const robots = ['User-agent: *', 'Allow: /'];
      if (siteUrl) {
        const urls = ROUTES.map((route) => `  <url><loc>${escapeHtml(`${siteUrl}${route}`)}</loc></url>`);
        write(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
        );
        robots.push(`Sitemap: ${siteUrl}/sitemap.xml`);
      } else {
        this.warn('SITE_URL is not set: og:image stays relative and no canonical links or sitemap.xml are generated.');
      }
      write('robots.txt', `${robots.join('\n')}\n`);
    },
  };
}
