import { useEffect, useRef, useState } from 'react'
import { CalendarCheck, ChevronDown, MessageCircle, Phone, Send } from 'lucide-react'
import { Link } from '../router.jsx'
import { TEL, WA } from '../lib/site.js'
import Select from './Select.jsx'

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'is-in' : ''} ${className}`} style={{ '--delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

// Renders the **bold** and [label](url) markup kept from the document
export function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={i}><Rich text={part.slice(2, -2)} /></strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, label, url] = link
      return url.startsWith('#')
        ? <a key={i} href={url}>{label}</a>
        : <a key={i} href={url} target="_blank" rel="noreferrer">{label}</a>
    }
    return part.replaceAll('**', '')
  })
}

export function SectionHead({ title, children, center = true }) {
  return (
    <Reveal className={`head ${center ? 'head-center' : ''}`}>
      <h2>{title}</h2>
      <span className="rule" />
      {children}
    </Reveal>
  )
}

export function CallBook({ className = '' }) {
  return (
    <div className={`actions ${className}`}>
      <a className="btn btn-gold" href={TEL}><Phone size={18} />Call Us</a>
      <Link className="btn btn-dark" to="/contact/#book"><CalendarCheck size={18} />Book Appointment</Link>
    </div>
  )
}

export function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {items.map((f, i) => (
        <Reveal key={f.q} delay={Math.min(i, 4) * 50} className={`faq-item ${open === i ? 'is-open' : ''}`}>
          <h3>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{f.q}</span><ChevronDown size={20} />
            </button>
          </h3>
          <div className="faq-body"><div>{f.a.map((p) => <p key={p}><Rich text={p} /></p>)}</div></div>
        </Reveal>
      ))}
    </div>
  )
}

// No server yet: the entered details open as a WhatsApp message to the clinic
function send(e) {
  e.preventDefault()
  const lines = [...new FormData(e.currentTarget)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)
  window.open(`${WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
}

const phoneProps = { type: 'tel', inputMode: 'tel', pattern: '[0-9+ \\-]{10,15}', required: true, autoComplete: 'tel' }

const HELP = ['Tooth pain', "Kids' check-up", 'Braces & Aligners', 'Implants', 'Other']

export function CallbackForm() {
  return (
    <form className="form card-form" onSubmit={send} id="callback">
      <label>Name<input name="Name" required autoComplete="name" /></label>
      <label>Phone<input name="Phone" {...phoneProps} /></label>
      <Select label="What do you need help with?" name="What do you need help with?" options={HELP} />
      <button className="btn btn-gold btn-block" type="submit"><Send size={18} />Get a Call Back</button>
    </form>
  )
}

const CONCERNS = ['Check-up & Cleaning', 'Tooth Pain', "Kids' Dentistry", 'Aligners & Braces', 'Implants', 'Root Canal', 'Smile Design', 'Home Visit (Dental Van)', 'Other']

export function AppointmentForm() {
  return (
    <form className="form card-form" onSubmit={send} id="book">
      <div className="form-row">
        <label>Name<input name="Name" required autoComplete="name" /></label>
        <label>Mobile Number<input name="Mobile Number" {...phoneProps} /></label>
      </div>
      <div className="form-row">
        <Select label="Concern" name="Concern" options={CONCERNS} />
        <label>Preferred Date &amp; Time<input name="Preferred Date & Time" type="datetime-local" required /></label>
      </div>
      <label>Message (optional)<textarea name="Message" rows="3" /></label>
      <button className="btn btn-gold btn-block" type="submit"><MessageCircle size={18} />Request My Appointment</button>
      <p className="micro">Our team will call you back within 2-3 working hours to confirm.</p>
    </form>
  )
}
