// Longer URLs from the document's internal-linking table
export const ALIASES = {
  '/treatments/pediatric-dentistry-perumbakkam/': '/pediatric-dentistry/',
  '/treatments/root-canal-treatment-perumbakkam/': '/root-canal/',
  '/treatments/dental-implants-perumbakkam/': '/implant-dentistry/',
  '/treatments/clear-aligners-braces-perumbakkam/': '/aligners-braces/',
  '/treatments/smile-design-chennai/': '/smile-design-dentistry/',
  '/treatments/wisdom-tooth-removal-perumbakkam/': '/wisdom-tooth-removal/',
}

export const SITE = 'https://drvelsdentistry.com'
const SHARE_IMAGE = '/img/leaflet.jpg'

const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ').replaceAll('**', '') },
  })),
})

export function buildRoutes(c) {
  const routes = {
    '/': { page: 'home', meta: c.meta.home, schema: [c.schema, faqSchema(c.faqs.home)] },
    '/about/': { page: 'about', meta: c.meta.about, schema: [faqSchema(c.faqs.about)] },
    '/our-team/': { page: 'team', meta: { title: "Our Team | Dr Vel's Dentistry" } },
    '/treatments/': { page: 'treatments', meta: c.meta.treatments },
    '/gallery/': { page: 'gallery', meta: c.meta.gallery },
    '/contact/': { page: 'contact', meta: c.meta.contact, schema: [faqSchema(c.faqs.contact)] },
    '/privacy-policy/': { page: 'privacy', meta: { title: "Privacy Policy | Dr Vel's Dentistry" } },
    '/terms-and-conditions/': { page: 'terms', meta: { title: "Terms and Conditions | Dr Vel's Dentistry" } },
  }
  for (const t of c.treatments) {
    const faqs = t.sections.flatMap((s) => s.blocks).filter((b) => b.type === 'faq').flatMap((b) => b.items)
    routes[`/${t.slug}/`] = { page: 'treatment', slug: t.slug, meta: t.meta, image: t.image, schema: [faqSchema(faqs)] }
  }
  // Every page gets its own canonical address; pages without social copy reuse their title
  for (const [path, route] of Object.entries(routes)) {
    const m = route.meta
    const ogTitle = m.ogTitle || m.title
    const ogDescription = m.ogDescription || m.description
    route.meta = {
      ...m,
      url: SITE + path,
      image: SITE + (route.image ?? SHARE_IMAGE),
      ogTitle,
      ogDescription,
      twitterTitle: m.twitterTitle || ogTitle,
      twitterDescription: m.twitterDescription || ogDescription,
    }
  }
  return routes
}

export function metaTags(m) {
  return [
    ['name', 'description', m.description],
    ['name', 'keywords', m.keywords],
    ['property', 'og:title', m.ogTitle],
    ['property', 'og:description', m.ogDescription],
    ['property', 'og:type', 'website'],
    ['property', 'og:url', m.url],
    ['property', 'og:site_name', "Dr Vel's Dentistry"],
    ['property', 'og:locale', 'en_IN'],
    ['property', 'og:image', m.image],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', m.twitterTitle],
    ['name', 'twitter:description', m.twitterDescription],
    ['name', 'twitter:image', m.image],
  ]
}
