// Writes a static index.html per URL so each page ships its own meta tags and schema
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { ALIASES, buildRoutes, metaTags } from '../src/lib/routes.js'

const content = JSON.parse(readFileSync('src/data/content.json', 'utf8'))
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const routes = buildRoutes(content)

function write(path, route) {
  const tags = [
    ...metaTags(route.meta).filter(([, , v]) => v).map(([a, k, v]) => `<meta ${a}="${k}" content="${esc(v)}" />`),
    ...(route.schema ?? []).map((d) => `<script type="application/ld+json">${JSON.stringify(d).replaceAll('<', '\u003c')}</script>`),
  ]
  const page = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(route.meta.title)}</title>`)
    .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}index.html`, page)
}

for (const [path, route] of Object.entries(routes)) write(path, route)
for (const [from, to] of Object.entries(ALIASES)) write(from, routes[to.split('#')[0]])
console.log(`Prerendered ${Object.keys(routes).length} pages`)
