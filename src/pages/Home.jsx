import { useEffect, useState } from 'react'
import { ArrowRight, Award, BadgeCheck, BrainCircuit, Building2, CalendarCheck, Check, House, Mail, MapPin, MessageCircle, Phone, ReceiptText, ScanLine, School, ShieldCheck, Smile, Star, ThumbsUp, Truck, Users } from 'lucide-react'
import { Link } from '../router.jsx'
import { ADDRESS, content, EMAIL, MAP_EMBED, PHONE, TEL, WA, WHATSAPP } from '../lib/site.js'
import { AppointmentForm, CallbackForm, Faq, Reveal, SectionHead } from '../components/ui.jsx'
import { AwardStrip, GoogleReviews, Showcase, TreatmentGrid, WhoWeAre } from '../components/shared.jsx'
import { withBase } from '../lib/base.js'

const SLIDES = [1, 2, 3, 4].map((n) => withBase(`/img/hero-${n}.webp`))
// Temporary illustration: put the clinic's van photo in public/img and change this path
const VAN_IMAGE = '/img/mobile-van.svg'
const STATS = [[Award, '20+', 'Years of Experience'], [ThumbsUp, '1L+', 'Successful Procedures'], [Smile, '15K+', 'Happy Families']]

function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 4500)
    return () => clearInterval(id)
  }, [])
  return (
    <>
      <section className="slides" aria-label="Clinic photos">
        {SLIDES.map((s, n) => (
          <img key={s} src={s} className={n === i ? 'on' : ''}
            alt="Dr Sakthivel with a family patient at Dr Vel's Dentistry, Perumbakkam, Chennai" aria-hidden={n !== i} />
        ))}
        <div className="dots">
          {SLIDES.map((s, n) => <button type="button" key={s} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`} />)}
        </div>
      </section>
      <div className="wrap">
        <div className="stats grid grid-3">
          {STATS.map(([Icon, num, label], n) => (
            <Reveal key={label} delay={n * 120} className="stat"><Icon size={34} /><strong>{num}</strong><span>{label}</span></Reveal>
          ))}
        </div>
      </div>
    </>
  )
}

const DIRECTOR = [
  "With over 20 years in dentistry and leadership roles across corporate dental hospitals, Dr Sakthivel founded Dr Vel's Dentistry to bring back personal, ethical family dental care. He leads a team that has completed over 1 lakh successful procedures.",
  "Welcome to Dr Vel's Dentistry, the best dental clinic in Perumbakkam, Chennai. Our unique formula of Expertise, Experience & Ethics gives you the right reason to choose us.",
  'The right mix of Technology, Personalized Approach and Transparency is the hallmark of our dental care in Perumbakkam, Chennai.',
  'From a humble beginning as a duty doctor in a family-owned clinic to the peak of a career as Clinical Director & Chief at a leading chain of corporate dental clinics, we are proud to have settled into a concept of family dentistry.',
  'We were recognized by the Times Health Group with the Service Excellence Award in Kids & Family Dentistry in February 2024.',
  'The concept of personalized family dental care needs to be revived. To nurture this brainchild, we vowed to bring back personalized family dentistry in Chennai by starting this practice.',
  "We are deeply humbled by our patients' continuous support and their belief in personalized family dentistry. We have grown into a team of 20 members, with world-renowned specialists, clinical heads, duty doctors and chairside dental assistants, making us a trusted name for anyone looking for the best dentist in Chennai. We have successfully crossed 1,00,000 appointments.",
  'Come and experience a world of difference, where our unique EEE concept brings affordable, super-specialty, advanced dentistry in Perumbakkam, Chennai, with a personalized touch.',
]

const WHY = [
  [BrainCircuit, 'AI-Assisted Diagnosis', 'We are the first dental clinic in the OMR area to use an AI-powered Dental Scano Robot. It helps us detect problems early and accurately, often before you feel any pain.'],
  [ScanLine, 'Full-Mouth Digital X-Ray & Intraoral Scanner', 'We were also the first in OMR to offer full-mouth digital X-rays with intraoral scanning. That means lower radiation, instant images, and a treatment plan you can see on screen.'],
  [BadgeCheck, 'Doctor-Owned, No Branches', "There's no sales targets and no rotating doctors. Dr Sakthivel personally leads clinical care, and our patients say he remembers their names and dental history for years."],
  [ReceiptText, 'Transparent, Fixed Billing', 'You get a clear treatment plan and a fixed cost before we start, so there are no surprises midway. Patients mention this in reviews again and again.'],
  [Users, 'Specialist Team of 20', 'Specialists, clinical heads, duty doctors and trained chairside assistants work together, so every procedure is handled by the right expert.'],
  [ShieldCheck, 'Strict Sterilisation & Hygiene', 'Every instrument goes through hospital-grade sterilisation, with single-use disposables wherever possible.'],
]

const STEPS = [
  ['Book', "Call, WhatsApp or fill in the form. We'll confirm your slot quickly."],
  ['Scan & Diagnose', 'Digital X-ray, intraoral scan and AI-assisted check-up.'],
  ['Clear Plan, Fixed Cost', 'We explain your options in simple language, with the exact cost upfront.'],
  ['Treat & Follow Up', "Comfortable treatment, then timely follow-ups until you're fully healed."],
]

const FILTERS = ['Aligners', 'Smile Design', 'Implants', 'Whitening']

// Add consented before/after images here: { filter, src }
const SMILES = []

function RealSmiles() {
  const [active, setActive] = useState(FILTERS[0])
  const shown = SMILES.filter((s) => s.filter === active)
  return (
    <section className="section section-cream">
      <div className="wrap">
        <SectionHead title="Real Smiles, Real Results" />
        <div className="chips">
          {FILTERS.map((f) => <button type="button" key={f} className={f === active ? 'on' : ''} aria-pressed={f === active} onClick={() => setActive(f)}>{f}</button>)}
        </div>
        {shown.length
          ? <div className="grid grid-3">{shown.map((s) => <img key={s.src} src={withBase(s.src)} alt="Smile makeover before and after – clear aligners, Dr Vel's Dentistry" />)}</div>
          : <Reveal className="soon">{active} before and after photos coming soon.</Reveal>}
        <div className="actions actions-center"><Link className="btn btn-dark" to="/gallery/">Real Smiles gallery<ArrowRight size={18} /></Link></div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="wrap intro">
          <Reveal>
            <h1>Best Dental Clinic in Chennai for Kids &amp; Families</h1>
            <p className="lede">Doctor-owned, award-winning dental care led by Dr Sakthivel, with 20+ years of experience, advanced diagnostics and honest, fixed pricing.</p>
            <ul className="trust">
              <li><Check size={17} />20+ Years Experience</li>
              <li><Check size={17} />1 Lakh+ Procedures</li>
              <li><Check size={17} />15,000+ Happy Families</li>
              <li><Star size={17} />Rated "Excellent" on Google (150+ reviews)</li>
            </ul>
            <p>Dr Vel's Dentistry is the best dental clinic in Perumbakkam, Chennai for complete family dental care. From routine check-ups and children's dentistry to root canals, implants and smile makeovers, we provide gentle, personalised treatment for every age. With modern technology, a skilled specialist team and clear, transparent pricing, we make every visit comfortable, simple and stress-free.</p>
            <div className="actions">
              <a className="btn btn-gold" href="#callback"><CalendarCheck size={18} />Book Your Consultation</a>
              <a className="btn btn-dark" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp Us {WHATSAPP}</a>
            </div>
          </Reveal>
          <Reveal delay={150}><CallbackForm /></Reveal>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <SectionHead title="Meet the Best Dentist in Chennai – Dr Sakthivel" />
          <div className="split split-top">
            <Reveal className="frame frame-sticky"><img src={withBase('/img/director.png')} alt="Dr Sakthivel, Clinical Director and family dentist in Perumbakkam, Chennai" loading="lazy" /></Reveal>
            <Reveal delay={100}>
              <h3 className="sub-title">Dr Sakthivel – From The Desk Of The Clinical Director</h3>
              <ul className="bullets">{DIRECTOR.map((d) => <li key={d}>{d}</li>)}</ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow center">
          <SectionHead title="Our Specialist Team" />
          <Reveal className="frame frame-team"><img src={withBase('/img/team.jpg')} alt="Specialist dental team at Dr Vel's Dentistry, Perumbakkam" loading="lazy" /></Reveal>
          <div className="actions actions-center"><Link className="btn btn-gold" to="/our-team/">View Full Team<ArrowRight size={18} /></Link></div>
        </div>
      </section>

      <WhoWeAre />

      <section className="section">
        <div className="wrap">
          <SectionHead title="Why Families Choose Our Dental Clinic" />
          <div className="grid grid-3">
            {WHY.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={(i % 3) * 90}><div className="card feature"><span className="icon"><Icon size={26} /></span><h3>{title}</h3><p>{text}</p></div></Reveal>
            ))}
          </div>
          <div className="actions actions-center"><Link className="btn btn-gold" to="/contact/#book"><CalendarCheck size={18} />Book Your Visit Today</Link></div>
        </div>
      </section>

      <section className="section section-cream" id="reviews">
        <div className="wrap">
          <SectionHead title="What Our Patients Say" />
          <GoogleReviews />
        </div>
      </section>

      <AwardStrip />

      <section className="section" id="treatments">
        <div className="wrap">
          <SectionHead title="Complete Dental Care in Chennai, for Every Age" />
          <TreatmentGrid />
          <div className="actions actions-center"><a className="btn btn-gold" href={TEL}><Phone size={18} />Call Us!</a></div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <SectionHead title="Award-Winning Kids Dentistry in Perumbakkam">
            <p>Your child's first dental experiences shape how they feel about dentists for life. That's why our kids' dental care was recognised by the <strong>Times Group with the Service Excellence Award in Kids &amp; Family Dentistry (2024)</strong>.</p>
            <p>From first check-ups and cavity prevention to braces for growing smiles, our paediatric team keeps every visit calm, playful and pain-aware.</p>
            <p><Link className="text-link" to="/pediatric-dentistry/">Book Your Child's First Visit<ArrowRight size={16} /></Link></p>
          </SectionHead>
          <Showcase />
        </div>
      </section>

      <section className="section section-gold">
        <div className="wrap split">
          <Reveal className="van"><img src={withBase(VAN_IMAGE)} alt="Mobile dental van for doorstep dental care across OMR, Chennai" width="800" height="560" loading="lazy" /></Reveal>
          <Reveal delay={100}>
            <h2>Doorstep Dentistry with Our Mobile Dental Van</h2>
            <p>Can't come to the clinic? We'll come to you. Ours is the first clinic in OMR with a fully equipped <strong>mobile dental van</strong>, which brings check-ups and selected treatments to:</p>
            <ul className="ticks ticks-dark">
              <li><House size={20} /><span>Elderly and bedridden patients at home</span></li>
              <li><Building2 size={20} /><span>Apartment communities and gated societies</span></li>
              <li><School size={20} /><span>Schools and corporate offices along OMR</span></li>
            </ul>
            <div className="actions"><Link className="btn btn-dark" to="/contact/#book"><Truck size={18} />Book a Visit!</Link></div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="Your First Visit in 4 Simple Steps" />
          <ol className="grid grid-4 steps">
            {STEPS.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 100}><span className="num">{i + 1}</span><h3>{title}</h3><p>{text}</p></Reveal>
            ))}
          </ol>
        </div>
      </section>

      <RealSmiles />

      <section className="section">
        <div className="wrap narrow">
          <SectionHead title="Frequently Asked Questions" />
          <Faq items={content.faqs.home} />
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <SectionHead title="Ready for Your Perfect Smile?">
            <p>Book a consultation at the dental clinic Perumbakkam families recommend to each other. Personal care, advanced technology, and honest pricing from your first visit.</p>
          </SectionHead>
          <div className="actions actions-center actions-top">
            <a className="btn btn-gold" href="#book"><CalendarCheck size={18} />Book Appointment</a>
            <a className="btn btn-outline" href={TEL}><Phone size={18} />Call Now {PHONE}</a>
          </div>
          <div className="split split-stretch">
            <Reveal><AppointmentForm /></Reveal>
            <Reveal delay={120} className="map"><iframe title="Map to Dr Vel's Dentistry" src={MAP_EMBED} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></Reveal>
          </div>
          <div className="reach">
            <p><MapPin size={20} /><span>{ADDRESS}</span></p>
            <p><Mail size={20} /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
