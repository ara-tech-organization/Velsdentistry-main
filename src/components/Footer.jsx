import { AtSign, ChevronRight, Mail, MapPin, Phone, ThumbsUp } from 'lucide-react'
import { Link } from '../router.jsx'
import { ADDRESS, content, EMAIL, FACEBOOK, INSTAGRAM, MAPS, PHONE, TAGLINE, TEL } from '../lib/site.js'
import './Footer.css'
import { withBase } from '../lib/base.js'

const PAGES = [['/', 'Home'], ['/about/', 'About'], ['/our-team/', 'Our Team'], ['/treatments/', 'Treatments'], ['/gallery/', 'Gallery'], ['/contact/', 'Contact']]

const CONTACT = [
  [MapPin, ADDRESS, MAPS, true],
  [Phone, PHONE, TEL],
  [Mail, EMAIL, `mailto:${EMAIL}`],
]

const List = ({ title, links, className = '' }) => (
  <nav className={`f-col ${className}`} aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map(([to, label]) => <li key={to}><Link to={to}><ChevronRight size={15} />{label}</Link></li>)}
    </ul>
  </nav>
)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-brand">
          <Link to="/"><img src={withBase('/img/logo.png')} alt="Dr Vel's Dentistry logo" loading="lazy" /></Link>
          <p>{TAGLINE}</p>
          <div className="f-social">
            <a href={FACEBOOK} target="_blank" rel="noreferrer"><ThumbsUp size={17} />Facebook</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer"><AtSign size={17} />Instagram</a>
          </div>
        </div>

        <div className="f-grid">
          <List title="Menu" links={PAGES} />
          <List title="Treatments" className="f-treatments" links={content.treatments.map((t) => [`/${t.slug}/`, t.name])} />
          <address className="f-col">
            <h2>Contact</h2>
            {CONTACT.map(([Icon, text, href, external]) => (
              <a key={href} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                <span className="f-icon"><Icon size={18} /></span><span>{text}</span>
              </a>
            ))}
          </address>
        </div>
      </div>

      <div className="f-base">
        <div className="wrap">
          <span>Dr Vel's Dentistry</span>
          <span><Link to="/privacy-policy/">Privacy Policy</Link><Link to="/terms-and-conditions/">Terms and Conditions</Link></span>
        </div>
      </div>
    </footer>
  )
}
