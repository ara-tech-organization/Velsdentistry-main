import { BrainCircuit, CalendarCheck, GraduationCap, History, Phone, ScanLine, ShieldCheck, Trophy, Truck, Users } from 'lucide-react'
import { Link } from '../router.jsx'
import { content, TEL } from '../lib/site.js'
import { Faq, Reveal, SectionHead } from '../components/ui.jsx'
import { AwardStrip } from '../components/shared.jsx'
import AwardsShowcase from '../components/AwardsShowcase.jsx'
import { withBase } from '../lib/base.js'

const NUMBERS = [
  [CalendarCheck, '100,000+', 'Appointments completed'],
  [History, '20+ Years', 'Clinical leadership experience'],
  [Users, '20-Member Team', 'Specialists, clinical heads, duty doctors, assistants'],
  [Trophy, '2 National Awards', 'Times Health 2024 · Famdent 2025'],
]
const EEE = [
  [GraduationCap, 'Expertise', "Super-specialty dentists for every need, from kids' dentistry to aligners, implants and full-mouth rehabilitation, all under one roof."],
  [History, 'Experience', "More than 20 years of clinical leadership and over 100,000 appointments. We've seen almost every case before."],
  [ShieldCheck, 'Ethics', 'Transparent treatment plans, clear pricing before we start, and only the treatment you actually need.'],
]
const TECH = [
  [BrainCircuit, 'AI-Assisted Diagnosis with the Dental Scano Robot', 'The first AI-empowered dental clinic in OMR. AI scanning helps us find problems earlier and diagnose more accurately.'],
  [ScanLine, 'Full-Mouth Digital X-Ray + Intraoral Scanner', 'The first clinic in OMR to offer both. That means lower radiation, instant images and no messy impression trays.'],
  [Truck, 'Mobile Dental Van: Doorstep Dentistry', 'Dental care that comes to your home, office, school or apartment community.', 'Request a Van Visit'],
]

const Cards = ({ items }) => (
  <div className="grid grid-3">
    {items.map(([Icon, title, text, cta], i) => (
      <Reveal key={title} delay={i * 100}>
        <div className="card feature">
          <span className="icon"><Icon size={26} /></span><h3>{title}</h3><p>{text}</p>
          {cta && <Link className="btn btn-gold btn-small" to="/contact/#book">{cta}</Link>}
        </div>
      </Reveal>
    ))}
  </div>
)

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="wrap about-hero-inner">
          <div className="about-copy rise">
            <h1>About Us</h1>
            <h2>The Family Dentist OMR Trusts: Doctor-Owned, Personal, Award-Winning</h2>
            <p>One clinic. One clinical director. No chain, no branches. Personalised dental care for your whole family, backed by technology that's first of its kind in OMR.</p>
            <div className="actions">
              <Link className="btn btn-gold" to="/contact/#book"><CalendarCheck size={18} />Book a Consultation</Link>
              <a className="btn btn-outline" href={TEL}><Phone size={18} />Call Now</a>
            </div>
          </div>
          <div className="collage rise rise-late">
            <img className="collage-main" src={withBase('/img/hero-4.webp')} alt="Dr Vel's Dentistry clinic entrance on Perumbakkam Main Road, Nookampalayam" />
            <img className="collage-small" src={withBase('/img/hero-3.webp')} alt="Child-friendly dental treatment area for kids in Perumbakkam" />
            <p className="collage-badge"><Trophy size={26} /><span><strong>2 National Awards</strong>Times Health 2024 · Famdent 2025</span></p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead title="Our Numbers" />
          <div className="grid grid-4 numbers">
            {NUMBERS.map(([Icon, n, l], i) => <Reveal key={n} delay={i * 80} className="stat"><Icon size={26} /><strong>{n}</strong><span>{l}</span></Reveal>)}
          </div>
        </div>
      </section>
      <section className="section section-cream">
        <div className="wrap">
          <SectionHead title="From the Desk of Our Clinical Director" />
          <div className="split split-even director">
            <Reveal className="frame"><img src={withBase('/img/director.png')} alt="Dr Sakthivel, Clinical Director and family dentist in Perumbakkam, Chennai" loading="lazy" /></Reveal>
            <Reveal delay={100} className="director-text">
              <h3 className="sub-title">Dr Sakthivel — Clinical Director &amp; Founder</h3>
              <p>I started my career as a duty doctor in a family-owned clinic. Over 20 years I rose to Clinical Director and Chief at one of India's leading corporate dental chains.</p>
              <p>What I saw there shaped this clinic. As practices grow into chains, the personal relationship between a family and their dentist disappears.</p>
              <p>Dr Vel's Dentistry exists to bring that relationship back. It's doctor-owned and doctor-governed, with no branches by design, so every patient gets the attention of the people who actually run the practice.</p>
              <p className="sign">— Dr Sakthivel</p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section"><div className="wrap"><SectionHead title="The EEE Promise: Expertise, Experience, Ethics" /><Cards items={EEE} /></div></section>
      <section className="section section-cream"><div className="wrap"><SectionHead title="Technology That Sees More" /><Cards items={TECH} /></div></section>
      <section className="section section-dark">
        <div className="wrap">
          <SectionHead title="Awards & Recognition" />
          <AwardsShowcase />
        </div>
      </section>
      <AwardStrip />
      <section className="section"><div className="wrap narrow"><SectionHead title="Frequently Asked Questions" /><Faq items={content.faqs.about} /></div></section>
    </>
  )
}
