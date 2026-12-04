import { useEffect, useState } from 'react'
import { CalendarDays, ChevronDown, FileText, ListTree, ShieldCheck } from 'lucide-react'
import legal from '../data/legal.json'
import { Link } from '../router.jsx'
import { Reveal, Rich } from '../components/ui.jsx'
import './Legal.css'

const PAGES = [
  ['privacy', '/privacy-policy/', ShieldCheck],
  ['terms', '/terms-and-conditions/', FileText],
]

// Splits the document into its introduction, its contents list and one group per numbered section
function parse(doc) {
  const at = doc.blocks.findIndex((b) => b.type === 'h' && b.text === 'Contents')
  const [company, updated, ...intro] = doc.blocks.slice(0, at)
  const sections = []
  for (const b of doc.blocks.slice(at + 2)) {
    if (b.type === 'h' && b.level === 2) sections.push({ head: b, blocks: [] })
    else sections.at(-1).blocks.push(b)
  }
  return { company, updated, intro, contents: doc.blocks[at + 1].items, sections }
}

function Block({ b }) {
  if (b.type === 'h') {
    const Tag = `h${Math.min(b.level, 4)}`
    return <Tag id={b.id}><Rich text={b.text} /></Tag>
  }
  if (b.type === 'ul') {
    return (
      <ul>
        {b.items.map((it, n) => (
          <li key={n} className={`depth-${it.depth}`}>
            {it.lines.map((l, k) => <span key={k}><Rich text={l} /></span>)}
          </li>
        ))}
      </ul>
    )
  }
  return <p><Rich text={b.text} /></p>
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const onScroll = () => {
      const passed = ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top < 160)
      setActive(passed.at(-1) ?? ids[0])
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])
  return active
}

const DOCS = Object.fromEntries(Object.entries(legal).map(([kind, doc]) => {
  const parts = parse(doc)
  const ids = parts.sections.flatMap((s) => [s.head, ...s.blocks.filter((b) => b.type === 'h')]).map((h) => h.id)
  return [kind, { ...parts, title: doc.title, ids }]
}))

export default function Legal({ kind }) {
  const doc = DOCS[kind]
  const active = useActiveSection(doc.ids)
  const [open, setOpen] = useState(false)
  return (
    <>
      <section className="legal-hero">
        <div className="wrap rise">
          <h1>{doc.title}</h1>
          <p className="legal-company">{doc.company.text}</p>
          <p className="legal-date"><CalendarDays size={17} />{doc.updated.text}</p>
          <nav className="legal-tabs" aria-label="Legal pages">
            {PAGES.map(([key, to, Icon]) => (
              <Link key={key} to={to} className={key === kind ? 'active' : ''}><Icon size={18} />{legal[key].title}</Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="legal-body">
        <div className="wrap legal-layout">
          <aside className={`toc ${open ? 'is-open' : ''}`}>
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
              <ListTree size={19} /><span>Contents</span><ChevronDown size={19} />
            </button>
            <ol>
              {doc.contents.map((it) => {
                const [, label, id] = it.lines[0].match(/^\[(.*)\]\(#(.*)\)$/)
                return (
                  <li key={id} className={`depth-${it.depth}`}>
                    <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
                  </li>
                )
              })}
            </ol>
          </aside>

          <article className="legal-main">
            <div className="legal-card legal-intro">
              {doc.intro.map((b, i) => <Block key={i} b={b} />)}
            </div>
            {doc.sections.map((s) => {
              const [, num, title] = s.head.text.match(/^(\d+)\.\s*(.*)$/)
              return (
                <Reveal as="section" className="legal-card" key={s.head.id}>
                  <h2 id={s.head.id}><span className="legal-num">{num}</span><span>{title}</span></h2>
                  {s.blocks.map((b, i) => <Block key={i} b={b} />)}
                </Reveal>
              )
            })}
          </article>
        </div>
      </div>
    </>
  )
}
