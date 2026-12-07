// Generates the static multi-page site into public/*.html, robots.txt, sitemap.xml, manifest.
import { writeFileSync, existsSync } from 'node:fs'
import { SITE } from './data.mjs'
const out = (f, s) => writeFileSync(new URL('../public/' + f, import.meta.url), s)
const pages = [
  ['index.html', './pages/home.mjs', 'home'],
  ['services.html', './pages/services.mjs', 'services'],
  ['work.html', './pages/work.mjs', 'work'],
  ['about.html', './pages/about.mjs', 'about'],
  ['contact.html', './pages/contact.mjs', 'contact']
]
const urls = []
for (const [file, mod, fn] of pages) {
  if (!existsSync(new URL(mod, import.meta.url))) { console.log('skip', file); continue }
  const m = await import(mod)
  out(file, m[fn]())
  urls.push(file === 'index.html' ? '/' : '/' + file.replace('.html', ''))
  console.log('built', file)
}
const today = new Date().toISOString().slice(0, 10)
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${u === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`)
out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
out('site.webmanifest', JSON.stringify({ name: 'Zain Studio', short_name: 'Zain Studio', description: 'Digital agency in Karachi', start_url: '/', display: 'standalone', background_color: '#050505', theme_color: '#050505', icons: [{ src: '/static/brand/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/static/brand/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2))
