import Icon from './Icon.jsx'
import { categories, contact, dgLogo, images, projects, resume, roles } from '../data.js'

const expertise = [
  ['SEO, AEO & GEO', 'I build pages around the questions customers ask in search engines and AI assistants.'],
  ['Google Ads & Meta Ads', 'I plan campaigns around the audience, offer and landing page to attract relevant enquiries.'],
  ['Branding & web development', 'I carry a brand’s visual identity from its logo through to the website visitors use.'],
  ['Social media & AI content', 'I combine photography, short videos and AI-assisted editing to tell each client’s story.'],
]

export function Projects({ onSelect }) {
  return (
    <section className="wrap" id="projects">
      <div className="label">Digital Growth · Independent agency work</div>
      <h2>Selected <em>projects</em></h2>
      <p>Through Digital Growth, I manage client projects from brand identity and web development to paid campaigns.</p>
      <div className="grid">
        {projects.map(([name, category, result, , , url, direct], i) => {
          const content = (
            <>
              <img loading="lazy" src={images[i]} alt="" />
              <small>{category}</small>
              <h3>{name}</h3>
              <p>{result}</p>
            </>
          )
          if (direct && url) {
            const href = url.startsWith('http') ? url : `https://${url}`
            return (
              <a className="card" key={name} href={href} target="_blank" rel="noopener noreferrer">
                {content}
              </a>
            )
          }
          return (
            <button className="card" key={name} onClick={() => onSelect(i)}>
              {content}
            </button>
          )
        })}
      </div>
      <p className="note">Images illustrate each industry. Results are self-reported.</p>
    </section>
  )
}

export function Expertise() {
  return (
    <section className="wrap split expertise-section" id="expertise">
      <img className="expertise-bg-logo" src={dgLogo} alt="" aria-hidden="true" />
      <div>
        <div className="label">Expertise</div>
        <h2>How I <em>work</em></h2>
        {contact.agencyUrl && (
          <a
            className="btn gold expertise-cta"
            href={contact.agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit {contact.agency}
            <Icon d="M5 12h14M13 6l6 6-6 6" />
          </a>
        )}
      </div>
      <div>
        {expertise.map(([title, text]) => (
          <div className="row" key={title}><h3>{title}</h3><p>{text}</p></div>
        ))}
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="wrap split" id="experience">
      <div>
        <div className="label">Professional experience</div>
        <h2>Career <em>timeline</em></h2>
        <a className="btn" href={resume} download="Sai-Dileep-Pydipati.pdf">Download Resume</a>
      </div>
      <div className="timeline">
        {roles.map(([company, role]) => (
          <div className="row" key={company}><h3>{company}</h3><p>{role}</p></div>
        ))}
      </div>
    </section>
  )
}

export function Creative({ onSelect }) {
  return (
    <section className="wrap" id="creative">
      <div className="label">Digital Growth</div>
      <h2>Branding &amp; <em>creative design</em></h2>
      <p>Explore client projects by creative service.</p>
      <div className="gallery">
        {categories.map(([name, , d], i) => (
          <button className="tile" key={name} onClick={() => onSelect(i)}><Icon d={d} />{name}</button>
        ))}
      </div>
    </section>
  )
}
