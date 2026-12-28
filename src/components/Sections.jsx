import Icon from './Icon.jsx'
import { categories, contact, dgLogo, howIWork, images, projects, resume, roles } from '../data.js'

const expertise = [
  [
    'SEO, AEO & GEO',
    ['Technical SEO', 'AI Search', 'Local Ranking'],
    'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.35-4.35M11 8v6M8 11h6',
  ],
  [
    'Google Ads & Meta Ads',
    ['Lead Generation', 'Retargeting', 'Landing Pages'],
    'M3 11l14-6v14L3 13v-2ZM17 9a3 3 0 0 1 0 6M6 14l1.5 5h3L9 14',
  ],
  [
    'Branding & web development',
    ['Logo & Identity', 'Web Design', 'Performance'],
    'M12 2 2 7l10 5 10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  ],
  [
    'Social media & AI content',
    ['Reels & Video', 'Photography', 'AI Production'],
    'M3 6h18v12H3ZM10 9.5v5l4.5-2.5Z',
  ],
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
    <section className="wrap expertise-section" id="expertise">
      <img className="expertise-bg-logo" src={dgLogo} alt="" aria-hidden="true" />

      <div className="expertise-showcase">
        <figure className="expertise-visual">
          <div className="expertise-visual-inner">
            <img
              src={howIWork}
              alt="Digital Marketing — Plan, Promote, Grow: SEO AEO & GEO, Google Ads & Meta Ads, Branding & Identity, Web Development, Social Media & AI Content, Data & Analytics, Content Strategy, and Growth & Optimization"
              loading="lazy"
            />
          </div>
        </figure>

        <div className="expertise-right">
          <div className="expertise-header">
            <div className="label">Expertise</div>
            <h2>How I <em>work</em></h2>
            <p>
              From strategy and brand identity to paid ads and AI-assisted content, every channel runs as one focused growth system.
            </p>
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

          <div className="cap-grid">
            {expertise.map(([title, tags, icon]) => (
              <article className="cap-card" key={title}>
                <span className="cap-icon" aria-hidden="true">
                  <Icon d={icon} />
                </span>
                <div className="cap-body">
                  <h3>{title}</h3>
                  <div className="cap-tags">
                    {tags.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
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

export function Creative() {
  return (
    <section className="wrap" id="creative">
      <div className="label">Digital Growth</div>
      <h2>Branding &amp; <em>creative design</em></h2>
      <p>Core creative and digital growth services I deliver.</p>
      <div className="marquee" role="region" aria-label="Creative and digital growth services">
        <div className="marquee-track">
          <div className="marquee-group">
            {categories.map(([name, , d]) => (
              <div className="tile" key={name}>
                <Icon d={d} />
                <span>{name}</span>
              </div>
            ))}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {categories.map(([name, , d]) => (
              <div className="tile" key={`dup-${name}`}>
                <Icon d={d} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
