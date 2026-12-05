import { useState } from 'react'
import { Play } from 'lucide-react'
import { VIDEOS } from '../lib/site.js'
import { Reveal } from './ui.jsx'
import { withBase } from '../lib/base.js'

// About page layout: the award poster beside one large video player with thumbnails
export default function AwardsShowcase() {
  const [active, setActive] = useState(0)
  const [chosen, setChosen] = useState(false)
  const pick = (i) => { setActive(i); setChosen(true) }
  return (
    <div className="awards-stage">
      <Reveal className="frame awards-poster">
        <img src={withBase('/img/leaflet.jpg')} alt="Famdent Best Clinic of the Year Special Jury Award 2025 – Dr Vel's Dentistry" loading="lazy" />
      </Reveal>
      <Reveal delay={120} className="showcase-col">
        <h3 className="sub-title awards-title">Excellence Showcase</h3>
        <div className="player">
          <div className="player-main">
            <video key={VIDEOS[active]} src={`${VIDEOS[active]}${chosen ? '' : '#t=1'}`} controls autoPlay={chosen} preload="metadata" playsInline aria-label={`Dr Vel's Dentistry video ${active + 1}`} />
          </div>
          <div className="thumbs">
            {VIDEOS.map((src, i) => (
              <button type="button" key={src} className={i === active ? 'on' : ''} aria-pressed={i === active} aria-label={`Play video ${i + 1}`} onClick={() => pick(i)}>
                <video src={`${src}#t=5`} preload="metadata" muted playsInline tabIndex={-1} />
                <span><Play size={16} fill="currentColor" /></span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  )
}
