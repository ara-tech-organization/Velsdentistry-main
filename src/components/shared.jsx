import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Award, ChevronLeft, ChevronRight, Medal, Star, Trophy } from 'lucide-react'
import { Link } from '../router.jsx'
import { content, MAPS, VIDEOS } from '../lib/site.js'
import reviews from '../data/reviews.json'
import { Reveal, SectionHead } from './ui.jsx'
import { withBase } from '../lib/base.js'

// Wording from the document's image alt text table
const CARD_ALT = {
  'pediatric-dentistry': "Pediatric dentist treating a child at Dr Vel's Dentistry Perumbakkam",
  'implant-dentistry': 'Dental implant treatment in Perumbakkam, Chennai',
}

export function TreatmentGrid({ field = 'home' }) {
  return (
    <div className="grid grid-4">
      {content.treatments.map((t, i) => (
        <Reveal key={t.slug} delay={(i % 4) * 80}>
          <Link className="card t-card" to={`/${t.slug}/`}>
            <span className="t-img"><img src={withBase(t.image)} alt={CARD_ALT[t.slug] ?? `${t.name} treatment at Dr Vel's Dentistry Perumbakkam`} loading="lazy" /></span>
            <h3>{t.name}</h3>
            <p>{t[field]}</p>
            <span className="more">Know More<ArrowRight size={17} /></span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

export function Videos() {
  return (
    <div className="grid grid-4 videos">
      {VIDEOS.map((src, i) => (
        <Reveal key={src} delay={i * 80} className="video">
          <video src={`${src}#t=1`} controls preload="metadata" playsInline aria-label={`Dr Vel's Dentistry video ${i + 1}`} />
        </Reveal>
      ))}
    </div>
  )
}

export function Showcase() {
  return (
    <>
      <Reveal className="head head-center"><h3 className="sub-title">Excellence Showcase</h3><span className="rule" /></Reveal>
      <Videos />
    </>
  )
}

const Stars = ({ n }) => (
  <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: n }, (_, i) => <Star key={i} size={17} fill="currentColor" />)}
  </span>
)

function Review({ r }) {
  const [open, setOpen] = useState(false)
  const long = r.text.length > 140
  return (
    <article className="review">
      <header><span className="avatar">{r.name.charAt(0).toUpperCase()}</span><strong>{r.name}</strong></header>
      <Stars n={r.stars} />
      <p className={open || !long ? '' : 'clamp'}>{r.text}</p>
      {long && <button type="button" onClick={() => setOpen(!open)}>{open ? 'Hide' : 'Read more'}</button>}
    </article>
  )
}

export function GoogleReviews() {
  const track = useRef(null)
  const [paused, setPaused] = useState(false)

  // Moves one card at a time and loops round at either end
  const move = (dir) => {
    const el = track.current
    const step = el.children[0].offsetWidth + parseFloat(getComputedStyle(el).columnGap)
    const end = el.scrollWidth - el.clientWidth
    let left = el.scrollLeft + dir * step
    if (dir > 0 && el.scrollLeft >= end - 5) left = 0
    if (dir < 0 && el.scrollLeft <= 5) left = end
    el.scrollTo({ left, behavior: 'smooth' })
  }

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => move(1), 3000)
    return () => clearInterval(id)
  }, [paused])

  // Auto slide waits while someone is reading or using the carousel
  const hold = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onTouchStart: () => setPaused(true),
    onTouchEnd: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  }
  return (
    <>
      <Reveal className="rating">
        <strong>EXCELLENT</strong>
        <Stars n={5} />
        <span>Based on 150+ reviews on Google</span>
      </Reveal>
      <Reveal className="carousel" {...hold}>
        <button type="button" className="round" onClick={() => move(-1)} aria-label="Previous reviews"><ChevronLeft /></button>
        <div className="track" ref={track}>{reviews.map((r) => <Review key={r.name} r={r} />)}</div>
        <button type="button" className="round" onClick={() => move(1)} aria-label="Next reviews"><ChevronRight /></button>
      </Reveal>
      <div className="actions actions-center">
        <a className="btn btn-gold" href={MAPS} target="_blank" rel="noreferrer">Read All Reviews<ArrowRight size={18} /></a>
      </div>
    </>
  )
}

export function AwardStrip() {
  const items = [
    [Trophy, 'Times Health Service Excellence Award – Kids & Family Dentistry 2024'],
    [Trophy, 'Famdent Best Clinic of the Year, Special Jury Award (Zone 2), Mumbai 2025'],
    [Medal, 'Nominated in 6 categories at Famdent 2025'],
  ]
  return (
    <section className="award-strip" aria-label="Awards">
      <div className="wrap grid grid-3">
        {items.map(([Icon, text], i) => (
          <Reveal key={text} delay={i * 100} className="award"><Icon size={30} /><p>{text}</p></Reveal>
        ))}
      </div>
    </section>
  )
}

const WHO = [
  'Winner of The Times Health Service Excellence Award in Kids & Family Dentistry for the year 2024 Awarded by the Prestigious Times Group',
  'Winner of the Famdent Best Clinic of the Year Special Jury award (Zone 2) in Mumbai 2025',
  'Nominated as the best Dental Clinic in 6 categories – Best Aligner Dentist of the Year, Best Dental Team of the Year, Best Pediatric Dentist of the year, Rao Memorial Award by Famdent in Mumbai 2025',
]

export function WhoWeAre() {
  return (
    <section className="section section-dark">
      <div className="wrap split split-even">
        <Reveal className="frame frame-leaflet"><img src={withBase('/img/leaflet.jpg')} alt="Dr Vel's Dentistry receiving Times Health Service Excellence Award for Kids and Family Dentistry 2024" loading="lazy" /></Reveal>
        <div className="who-text">
          <SectionHead title="Who We Are" center={false} />
          <ul className="ticks">
            {WHO.map((w, i) => <Reveal as="li" delay={i * 100} key={w}><Award size={22} /><span>{w}</span></Reveal>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
