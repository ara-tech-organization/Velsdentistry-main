import { CalendarCheck, Clock, Mail, MapPin, MessageCircle, Navigation, Phone, Siren } from 'lucide-react'
import { content, EMAIL, EMERGENCY, EMERGENCY_TEL, MAP_EMBED, MAPS, PHONE, TEL, WA, WHATSAPP } from '../lib/site.js'
import PageHero from '../components/PageHero.jsx'
import { AppointmentForm, Faq, Reveal, SectionHead } from '../components/ui.jsx'

const WAYS = [
  [Phone, 'Call for Appointments', PHONE, TEL, 'Main appointment line, open during clinic hours'],
  [MessageCircle, 'WhatsApp Us', WHATSAPP, WA, "Send your name and preferred time, and we'll reply with a confirmed slot."],
  [Siren, 'Dental Emergency', EMERGENCY, EMERGENCY_TEL, 'Severe pain, swelling, a broken tooth or bleeding? Call us straight away.'],
]

export default function Contact() {
  return (
    <>
      <PageHero title="Book Your Visit to Dr Vel's Dentistry">
        <p>A doctor-owned family dental clinic on Perumbakkam Main Road, close to OMR. Call, WhatsApp or send a request, and our team will confirm your slot.</p>
        <div className="actions">
          <a className="btn btn-gold" href={TEL}><Phone size={18} />Call Now</a>
          <a className="btn btn-outline" href={WA} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp Us</a>
          <a className="btn btn-outline" href="#book"><CalendarCheck size={18} />Book Online</a>
        </div>
      </PageHero>
      <section className="section">
        <div className="wrap">
          <SectionHead title="Reach Us Your Way" />
          <div className="grid grid-3">
            {WAYS.map(([Icon, title, number, href, text], i) => (
              <Reveal key={title} delay={i * 100}>
                <a className="card feature center" href={href}><span className="icon"><Icon size={26} /></span><h3>{title}</h3><strong className="big">{number}</strong><p>{text}</p></a>
              </Reveal>
            ))}
          </div>
          <p className="email-line"><Mail size={20} />Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
      </section>
      <section className="section section-cream">
        <div className="wrap narrow"><SectionHead title="Request an Appointment" /><Reveal><AppointmentForm /></Reveal></div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHead title="Visit Our Clinic" />
          <div className="split split-stretch">
            <Reveal className="visit">
              <div className="card feature">
                <span className="icon"><MapPin size={26} /></span><h3>Address</h3>
                <p><strong>Dr Vel's Dentistry</strong><br />No. 225/3A, Sekarams Grandium,<br />Perumbakkam Main Road, Nookampalayam,<br />Chennai – 600100</p>
                <a className="btn btn-gold btn-small" href={MAPS} target="_blank" rel="noreferrer"><Navigation size={16} />Google Maps</a>
              </div>
              <div className="card feature">
                <span className="icon"><Clock size={26} /></span><h3>Clinic Timings</h3>
                <table><thead><tr><th>Day</th><th>Hours</th></tr></thead><tbody><tr><td>Monday – Saturday</td><td>11:00 AM – 8:30 PM</td></tr></tbody></table>
              </div>
            </Reveal>
            <Reveal delay={120} className="map"><iframe title="Map to Dr Vel's Dentistry" src={MAP_EMBED} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></Reveal>
          </div>
        </div>
      </section>
      <section className="section section-cream"><div className="wrap narrow"><SectionHead title="Frequently Asked Questions" /><Faq items={content.faqs.contact} /></div></section>
    </>
  )
}
