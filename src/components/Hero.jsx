import FloatingDots from './FloatingDots.jsx'
import Icon from './Icon.jsx'
import { portrait, resume } from '../data.js'

export default function Hero() {
  return (
    <div className="hero">
      <FloatingDots />
      <div className="wrap intro hero-grid">
        <div className="hero-copy">
          <div className="label">Hyderabad, India</div>
          <h1>Sai Dileep <em>Pydipati</em></h1>
          <h3>Digital Marketing Lead <span>&amp;</span> Growth Strategist</h3>
          <p>I help businesses attract quality leads and grow through SEO, performance advertising, creative content and AI-powered marketing.</p>
          <div className="actions">
            <a className="btn gold" href="#projects">View My Work</a>
            <a className="btn" href={resume} download="Sai-Dileep-Pydipati.pdf">
              <Icon d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />Download Resume
            </a>
          </div>
        </div>
        <div className="hero-media">
          <figure className="hero-portrait-frame">
            <div className="hero-portrait-inner">
              <img src={portrait} alt="Sai Dileep Pydipati" />
            </div>
            <figcaption className="hero-portrait-caption">
              <strong>Sai Dileep Pydipati</strong>
              <span>Director of Digital Growth</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  )
}
