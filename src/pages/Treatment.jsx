import { Check, Phone, Quote, UserRound } from 'lucide-react'
import { Link } from '../router.jsx'
import { content, PHONE, TEL } from '../lib/site.js'
import PageHero from '../components/PageHero.jsx'
import { CallBook, Faq, Reveal, Rich } from '../components/ui.jsx'

function Items({ items }) {
  const steps = items[0].title.startsWith('Step ')
  return (
    <div className={steps ? 'timeline' : 'grid grid-2'}>
      {items.map((it, i) => {
        const m = it.title.match(/^(?:Step )?(\d+)[.:]\s*(.*)$/)
        return (
          <Reveal key={it.title} delay={steps ? 0 : (i % 2) * 80}>
            <div className="card item">
              {m && <span className="num">{m[1]}</span>}
              <div>
                <h3>{m && steps && <small>Step {m[1]}</small>}{m ? m[2] : it.title}</h3>
                {it.text.map((p) => <p key={p}><Rich text={p} /></p>)}
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

function Block({ block }) {
  switch (block.type) {
    case 'p': return <Reveal as="p"><Rich text={block.text} /></Reveal>
    case 'lead': return <Reveal as="p"><strong>{block.text.replaceAll('**', '')}</strong></Reveal>
    case 'list': return (
      <Reveal as="ul" className="checks">
        {block.items.map((t) => <li key={t}><Check size={18} /><span><Rich text={t} /></span></li>)}
      </Reveal>
    )
    case 'items': return <Items items={block.items} />
    case 'faq': return <Faq items={block.items} />
    case 'cta': return <Reveal><CallBook /></Reveal>
    default: return null
  }
}

// Consecutive testimonials share one grid
function group(blocks) {
  const out = []
  for (const b of blocks) {
    if (b.type !== 'quote') out.push(b)
    else if (out.at(-1)?.type === 'quotes') out.at(-1).items.push(b)
    else out.push({ type: 'quotes', items: [b] })
  }
  return out
}

export default function Treatment({ slug }) {
  const t = content.treatments.find((x) => x.slug === slug)
  return (
    <>
      <PageHero title={t.h1} crumbs image={t.image} alt={`${t.name} treatment at Dr Vel's Dentistry, Perumbakkam, Chennai`}>
        <CallBook />
      </PageHero>
      <div className="wrap layout">
        <article className="article">
          {t.sections.map((s) => (
            <section key={s.title}>
              <Reveal as="h2">{s.title}</Reveal>
              {group(s.blocks).map((b, i) => b.type === 'quotes' ? (
                <div className="quotes" key={i}>
                  {b.items.map((q, n) => (
                    <Reveal as="figure" key={q.name} delay={n * 90}>
                      <Quote size={26} /><blockquote>{q.text}</blockquote>
                      <figcaption><UserRound size={17} />{q.name}</figcaption>
                    </Reveal>
                  ))}
                </div>
              ) : <Block key={i} block={b} />)}
            </section>
          ))}
        </article>
        <aside className="side">
          <nav aria-label="All treatments">
            {content.treatments.map((x) => <Link key={x.slug} to={`/${x.slug}/`} className={x.slug === slug ? 'active' : ''}>{x.name}</Link>)}
          </nav>
          <a className="btn btn-gold btn-block" href={TEL}><Phone size={18} />{PHONE}</a>
        </aside>
      </div>
    </>
  )
}
