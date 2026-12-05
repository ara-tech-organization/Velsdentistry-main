// Writes a static index.html per URL so each page ships its own meta tags and schema
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import process from 'node:process'
import { ALIASES, buildRoutes, metaTags, SITE } from '../src/lib/routes.js'

const content = JSON.parse(readFileSync('src/data/content.json', 'utf8'))
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const routes = buildRoutes(content)
// The GitHub Pages preview must not compete with drvelsdentistry.com in search results
const preview = process.argv.includes('--preview')

function write(path, route) {
  const tags = [
    ...(preview ? ['<meta name="robots" content="noindex, nofollow" />'] : []),
    `<link rel="canonical" href="${esc(route.meta.url)}" />`,
    ...metaTags(route.meta).filter(([, , v]) => v).map(([a, k, v]) => `<meta ${a}="${k}" content="${esc(v)}" />`),
    ...(route.schema ?? []).map((d) => `<script type="application/ld+json">${JSON.stringify(d).replaceAll('<', '\\u003c')}</script>`),
  ]
  const page = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(route.meta.title)}</title>`)
    .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}index.html`, page)
}

for (const [path, route] of Object.entries(routes)) write(path, route)
for (const [from, to] of Object.entries(ALIASES)) write(from, routes[to.split('#')[0]])
if (!preview) {
  const urls = Object.keys(routes).map((path) => `  <url><loc>${SITE}${path}</loc></url>`).join('\n')
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
}
// GitHub Pages serves this file for unknown URLs
copyFileSync('dist/index.html', 'dist/404.html')
console.log(`Prerendered ${Object.keys(routes).length} pages`)
