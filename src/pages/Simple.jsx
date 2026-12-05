import { content } from '../lib/site.js'
import PageHero from '../components/PageHero.jsx'
import { CallBook, Reveal, SectionHead } from '../components/ui.jsx'
import { AwardStrip, Showcase, TreatmentGrid } from '../components/shared.jsx'
import { withBase } from '../lib/base.js'

export function Treatments() {
  return (
    <>
      <PageHero title="Our Treatments"><p>{content.treatmentsIntro}</p></PageHero>
      <section className="section"><div className="wrap"><TreatmentGrid field="list" /><CallBook className="actions-center" /></div></section>
    </>
  )
}

export function Team() {
  return (
    <>
      <PageHero title="Our Specialist Team" />
      <section className="section">
        <div className="wrap narrow">
          <SectionHead title="Team Dr Vel's Dentistry" />
          <Reveal className="frame frame-team"><img src={withBase('/img/team.jpg')} alt="Specialist dental team at Dr Vel's Dentistry, Perumbakkam" /></Reveal>
          <CallBook className="actions-center" />
        </div>
      </section>
    </>
  )
}

const PHOTOS = [
  ['/img/hero-1.webp', "Dr Sakthivel with a family patient at Dr Vel's Dentistry, Perumbakkam, Chennai"],
  ['/img/hero-2.webp', "Dr Vel's Dentistry clinic, Perumbakkam"],
  ['/img/hero-3.webp', "Dr Vel's Dentistry treatment space, Perumbakkam"],
  ['/img/hero-4.webp', "Dr Vel's Dentistry dental care, Perumbakkam"],
  ['/img/team.jpg', "Specialist dental team at Dr Vel's Dentistry, Perumbakkam"],
  ['/img/leaflet.jpg', "Dr Vel's Dentistry receiving Times Health Service Excellence Award for Kids and Family Dentistry 2024"],
]

export function Gallery() {
  return (
    <>
      <PageHero title="Gallery" />
      <section className="section">
        <div className="wrap masonry">
          {PHOTOS.map(([src, alt], i) => <Reveal key={src} delay={(i % 3) * 80} className="shot"><img src={withBase(src)} alt={alt} loading="lazy" /></Reveal>)}
        </div>
      </section>
      <section className="section section-dark"><div className="wrap"><Showcase /></div></section>
      <AwardStrip />
    </>
  )
}
