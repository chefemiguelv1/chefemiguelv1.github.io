import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import fs from 'node:fs'

// Site address, launch switch and visit statistics, all in site.config.json.
// - url: the public address. On launch day change it to the final domain.
// - live: false keeps search engines out (test copy); true lets Google index the site.
// - umami: Umami website ID. Empty means no statistics script at all.
const CFG = JSON.parse(fs.readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'))
const SITE = CFG.url.replace(/\/$/, '')
const OLD = 'https://chefemiguelv1.github.io'

const PAGES = [
  ['/', 'weekly', '1.0'],
  ['/?lang=en', 'weekly', '0.9'],
  ['/privacidade.html', 'yearly', '0.2'],
  ['/cookies.html', 'yearly', '0.2'],
  ['/termos.html', 'yearly', '0.2'],
]

function seo() {
  return {
    name: 'mcs-seo',
    transformIndexHtml(html) {
      const head = [
        `<link rel="canonical" href="${SITE}/">`,
        `<link rel="alternate" hreflang="pt" href="${SITE}/">`,
        `<link rel="alternate" hreflang="en" href="${SITE}/?lang=en">`,
        `<link rel="alternate" hreflang="x-default" href="${SITE}/">`,
        '<meta property="og:locale:alternate" content="en_GB">',
        CFG.live ? '<meta name="robots" content="index, follow, max-image-preview:large">' : '<meta name="robots" content="noindex, nofollow">',
        CFG.umami ? `<script defer src="https://cloud.umami.is/script.js" data-website-id="${CFG.umami}" data-do-not-track="true"></script>` : '',
      ].filter(Boolean).join('\n')
      return html.split(OLD).join(SITE).replace('</title>', '</title>\n' + head)
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = PAGES.map(([p, f, pr]) => `  <url><loc>${SITE}${p.replace('&', '&amp;')}</loc><lastmod>${today}</lastmod><changefreq>${f}</changefreq><priority>${pr}</priority></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: CFG.live
        ? `User-agent: *\nAllow: /\nDisallow: /contacto.php\n\nSitemap: ${SITE}/sitemap.xml\n`
        : 'User-agent: *\nDisallow: /\n' })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // relative paths, so the build works in any folder (GitHub Pages, GoFact server)
  base: './',
  plugins: [react(), seo()],
})
