import { useEffect } from 'react'
import './App.css'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Treatment from './pages/Treatment.jsx'
import Legal from './pages/Legal.jsx'
import { Gallery, Team, Treatments } from './pages/Simple.jsx'
import { routes } from './lib/site.js'
import { ALIASES, metaTags } from './lib/routes.js'
import { navigate, useLocation } from './lib/nav.js'

function setHead(route) {
  document.title = route.meta.title
  for (const [attr, key, value] of metaTags(route.meta)) {
    let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
    if (!value) { tag?.remove(); continue }
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute(attr, key)
      document.head.append(tag)
    }
    tag.content = value
  }
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = route.meta.url
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove())
  for (const data of route.schema ?? []) {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.textContent = JSON.stringify(data)
    document.head.append(s)
  }
}

const PAGES = {
  home: () => <Home />,
  about: () => <About />,
  team: () => <Team />,
  treatments: () => <Treatments />,
  gallery: () => <Gallery />,
  contact: () => <Contact />,
  privacy: () => <Legal kind="privacy" />,
  terms: () => <Legal kind="terms" />,
  treatment: (r) => <Treatment key={r.slug} slug={r.slug} />,
}

export default function App() {
  const location = useLocation()
  const [rawPath, hash = ''] = location.split('#')
  const path = rawPath.endsWith('/') ? rawPath : `${rawPath}/`
  const route = routes[path] ?? routes['/']

  useEffect(() => {
    if (ALIASES[path]) { navigate(ALIASES[path]); return }
    setHead(route)
  }, [path, route])

  useEffect(() => {
    const target = hash && document.getElementById(hash)
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth' }))
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path, hash])

  return <Layout path={path}>{PAGES[route.page](route)}</Layout>
}
