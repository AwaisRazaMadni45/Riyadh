import fs from 'fs';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

const PAGES = ['/', '/products', '/gallery', '/about', '/quote', '/contact'];

function seoFiles(siteUrl) {
  return {
    name: 'seo-files',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl);
    },
    closeBundle() {
      const dist = path.resolve(process.cwd(), 'dist');
      if (!fs.existsSync(dist)) return;

      const robots = ['User-agent: *', 'Allow: /', 'Disallow: /admin'];
      if (siteUrl) robots.push(`Sitemap: ${siteUrl}/sitemap.xml`);
      fs.writeFileSync(path.join(dist, 'robots.txt'), robots.join('\n') + '\n');

      if (!siteUrl) {
        console.warn('[seo] VITE_SITE_URL is not set, so sitemap.xml was not generated.');
        return;
      }
      const today = new Date().toISOString().slice(0, 10);
      const urls = PAGES.map(
        (page) =>
          `  <url>\n    <loc>${siteUrl}${page}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${page === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
      ).join('\n');
      fs.writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '');

  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
    server: { port: 3000, host: true },
  };
});
