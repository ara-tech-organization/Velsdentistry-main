import { useEffect, useState } from 'react'
import { CalendarCheck, ChevronDown, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { Link } from '../router.jsx'
import Footer from './Footer.jsx'
import { content, PHONE, TEL, WA } from '../lib/site.js'
import { withBase } from '../lib/base.js'

const TICKER = [
  'Service Excellence awards in Kids & Family Dental Care 2024, By Prestigious Times of India group.',
  'Clinic of the Year – Famdent Award 2025',
  'Most Awarded Dental Clinic',
]

function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {[...TICKER, ...TICKER].map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}

function Header({ path }) {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState('')
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const close = () => { setOpen(false); setSub(''); document.activeElement?.blur() }
  const item = (to, label) => (
    <Link to={to} onClick={close} className={path === to ? 'active' : ''}>{label}</Link>
  )
  const drop = (key, to, label, children) => (
    <li className={`has-sub ${sub === key ? 'sub-open' : ''}`}>
      <span className="nav-line">
        {item(to, label)}
        <button type="button" aria-label={`Show ${label} menu`} aria-expanded={sub === key} onClick={() => setSub(sub === key ? '' : key)}><ChevronDown size={16} /></button>
      </span>
      <ul className={`sub ${key === 'treatments' ? 'sub-wide' : ''}`}>{children}</ul>
    </li>
  )
  return (
    <header className={`header ${solid ? 'is-solid' : ''}`}>
      <div className="wrap header-inner">
        <Link to="/" onClick={close} className="logo"><img src={withBase('/img/logo.png')} alt="Dr Vel's Dentistry, kids and family dentistry" /></Link>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          <ul>
            <li>{item('/', 'Home')}</li>
            <li>{item('/about/', 'About')}</li>
            <li>{item('/our-team/', 'Our Team')}</li>
            {drop('treatments', '/treatments/', 'Treatments', content.treatments.map((t) => <li key={t.slug}>{item(`/${t.slug}/`, t.name)}</li>))}
            <li>{item('/gallery/', 'Gallery')}</li>
            <li>{item('/contact/', 'Contact')}</li>
          </ul>
          <a className="btn btn-outline" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={18} />Click to WhatsApp</a>
        </nav>
        <button type="button" className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function StickyBar() {
  return (
    <div className="sticky">
      <a className="s-call" href={TEL}><Phone size={19} /><span>Call {PHONE}</span></a>
      <a className="s-wa" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={19} /><span>WhatsApp</span></a>
      <Link className="s-book" to="/contact/#book"><CalendarCheck size={19} /><span>Book Appointment</span></Link>
    </div>
  )
}

export default function Layout({ path, children }) {
  return (
    <>
      <Ticker />
      <Header path={path} />
      <main key={path} className="page">{children}</main>
      <Footer />
      <StickyBar />
    </>
  )
}
