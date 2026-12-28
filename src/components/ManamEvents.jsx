import { useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { contact, manamPoster } from '../data.js'

const offerings = [
  [
    'Events',
    'Weddings, corporate meets & curated experiences.',
    'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z',
  ],
  [
    'Catering',
    'Bespoke menus & warm hospitality for every guest.',
    'M4 11h16M5 11a7 7 0 0 1 14 0M12 4V2M2 15h20v2a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z',
  ],
  [
    'Celebrations',
    'Decor, stage design, photo & film under one roof.',
    'M12 3l2.6 5.3L20.5 9l-4.2 4.1 1 5.9L12 16.2 6.7 19l1-5.9L3.5 9l5.9-.7Z',
  ],
]

const icons = {
  play: 'M8 5v14l11-7Z',
  pause: 'M7 5h4v14H7ZM13 5h4v14h-4Z',
  muted: 'M11 5 6 9H2v6h4l5 4V5ZM22 9l-6 6M16 9l6 6',
  unmuted: 'M11 5 6 9H2v6h4l5 4V5ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14',
}

export default function ManamEvents() {
  const videoRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const [muted, setMuted] = useState(true)

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPaused(false)
    } else {
      v.pause()
      setPaused(true)
    }
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const telDigits = contact.phone.replace(/[^+\d]/g, '')

  return (
    <section className="manam-band" id="manam">
      <div className="wrap manam-card">
        <div className="manam-grid">
          <div className="manam-media">
            <div className="manam-video-frame">
              <video
                ref={videoRef}
                src="/manam-events.mp4"
                poster={manamPoster}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                onClick={togglePlay}
                aria-label="MANAM Events, Catering and Celebrations reveal video"
              />
              <div className="manam-controls">
                <button
                  type="button"
                  className="manam-ctrl"
                  onClick={togglePlay}
                  aria-label={paused ? 'Play video' : 'Pause video'}
                  title={paused ? 'Play' : 'Pause'}
                >
                  <Icon d={paused ? icons.play : icons.pause} />
                </button>
                <button
                  type="button"
                  className="manam-ctrl"
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute video' : 'Mute video'}
                  title={muted ? 'Unmute' : 'Mute'}
                >
                  <Icon d={muted ? icons.muted : icons.unmuted} />
                </button>
              </div>
            </div>
          </div>

          <div className="manam-copy">
            <div className="manam-eyebrow">New venture · Launching soon</div>
            <h2>MANAM <em>Events</em></h2>
            <p className="manam-tagline">Events <span>|</span> Catering <span>|</span> Celebrations</p>
            <p className="manam-lead">
              Expanding beyond digital growth into full-service event management — bringing structured planning, warm hospitality, and memorable production together for every occasion.
            </p>

            <div className="manam-list">
              {offerings.map(([title, desc, icon]) => (
                <div className="manam-item" key={title}>
                  <span className="manam-icon" aria-hidden="true">
                    <Icon d={icon} />
                  </span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>

            <div className="manam-actions">
              <a className="btn gold manam-cta" href="#contact">
                Enquire for Events
                <Icon d="M5 12h14M13 6l6 6-6 6" />
              </a>
              {telDigits && (
                <a className="btn manam-outline" href={`tel:${telDigits}`}>
                  Call {contact.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
