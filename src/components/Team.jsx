import { useState } from 'react'
import { portrait } from '../data.js'

const leadership = [
  {
    name: 'Sai Dileep Pydipati',
    role: 'Performance Marketing · Director',
    exp: '9+ yrs',
    initials: 'SD',
    photo: portrait,
    tone: '#c85012',
  },
  {
    name: 'Srinivas',
    role: 'Performance Marketing Lead',
    exp: '3+ yrs',
    initials: 'SR',
    tone: '#8a3c12',
  },
]

const departments = [
  {
    id: 'development',
    name: 'Development',
    leadTag: 'IT Freelance',
    leads: [
      { name: 'Saikiran Repaka', role: 'Lead Developer · IT Freelance', exp: '3+ yrs', initials: 'SK', tone: '#c85012' },
    ],
    members: [
      { name: 'Frontend Developer', role: 'React & Responsive UI', exp: '3+ yrs', initials: 'FE' },
      { name: 'Backend & API Dev', role: 'Deployment & Integrations', exp: '3+ yrs', initials: 'BE' },
    ],
  },
  {
    id: 'seo',
    name: 'SEO, AEO & GEO',
    leadTag: 'Search & AI',
    leads: [
      { name: 'Lokesh', role: 'SEO, AEO & GEO Lead', exp: '3+ yrs', initials: 'LK', tone: '#b84326' },
    ],
    members: [
      { name: 'Technical SEO Exec', role: 'Audits, Schema & Speed', exp: '3+ yrs', initials: 'TS' },
      { name: 'AEO / GEO Specialist', role: 'AI Search Visibility', exp: '3+ yrs', initials: 'AI' },
    ],
  },
  {
    id: 'uiux',
    name: 'UI/UX Design',
    leadTag: 'Design',
    leads: [
      { name: 'Ajay', role: 'UI/UX Design Lead', exp: '3+ yrs', initials: 'AJ', tone: '#d46b1a' },
    ],
    members: [
      { name: 'Visual Designer', role: 'Brand Kits & Systems', exp: '3+ yrs', initials: 'VD' },
      { name: 'Product UX Designer', role: 'Wireframes & Prototypes', exp: '3+ yrs', initials: 'UX' },
    ],
  },
  {
    id: 'content',
    name: 'Content Writing',
    leadTag: 'Editorial',
    leads: [
      { name: 'Sruthi', role: 'Content Writing Lead', exp: '3+ yrs', initials: 'SH', tone: '#a85219' },
    ],
    members: [
      { name: 'SEO Copywriter', role: 'Blogs & Landing Pages', exp: '3+ yrs', initials: 'CW' },
      { name: 'Social Script Writer', role: 'Reels & Ad Copy', exp: '3+ yrs', initials: 'SW' },
    ],
  },
  {
    id: 'editing',
    name: 'Editing & Video',
    leadTag: 'Production',
    leads: [
      { name: 'Raju', role: 'Senior Video Editor', exp: '3+ yrs', initials: 'RJ', tone: '#7a4a2a' },
      { name: 'Poorna', role: 'Creative & Motion Editor', exp: '3+ yrs', initials: 'PR', tone: '#9e471a' },
    ],
    members: [
      { name: 'Reels & Shorts Editor', role: 'Vertical Video Cuts', exp: '3+ yrs', initials: 'RE' },
      { name: 'Color & Motion Artist', role: 'Transitions & Grading', exp: '3+ yrs', initials: 'CM' },
    ],
  },
  {
    id: 'gmb',
    name: 'GMB & Local SEO',
    leadTag: 'Local Growth',
    leads: [
      { name: 'Dileep', role: 'GMB Optimization Lead', exp: '3+ yrs', initials: 'DL', tone: '#c27a1e' },
    ],
    members: [
      { name: 'Local Listings Exec', role: 'Maps & Citations', exp: '3+ yrs', initials: 'LL' },
      { name: 'Reputation Specialist', role: 'Reviews & Posts', exp: '3+ yrs', initials: 'RS' },
    ],
  },
  {
    id: 'telecalling',
    name: 'Tele Calling',
    leadTag: 'Client Desk',
    leads: [
      { name: 'Rani', role: 'Tele Calling Lead', exp: '3+ yrs', initials: 'RN', tone: '#8c3d1e' },
    ],
    members: [
      { name: 'Lead Coordinator', role: 'Inbound Follow-ups', exp: '3+ yrs', initials: 'LC' },
      { name: 'Client Support Exec', role: 'Scheduling & Updates', exp: '3+ yrs', initials: 'CS' },
    ],
  },
]

const filters = [
  { id: 'all', label: 'All Teams' },
  { id: 'performance', label: 'Performance Marketing' },
  ...departments.map(d => ({ id: d.id, label: d.name })),
]

function PersonCard({ person, compact = false, isTop = false }) {
  return (
    <div className={`org-person${compact ? ' is-member' : ''}${isTop ? ' is-top' : ''}`}>
      <div
        className="org-avatar"
        style={person.photo ? undefined : { background: person.tone || '#5c4a3c' }}
        aria-hidden="true"
      >
        {person.photo ? (
          <img src={person.photo} alt="" />
        ) : (
          <span>{person.initials}</span>
        )}
      </div>
      <div className="org-meta">
        <strong>{person.name}</strong>
        <small>{person.role}</small>
      </div>
      <span className="org-exp">{person.exp}</span>
    </div>
  )
}

export default function Team() {
  const [selected, setSelected] = useState('all')

  const showTop = selected === 'all' || selected === 'performance'
  const visibleDepts =
    selected === 'all'
      ? departments
      : selected === 'performance'
        ? []
        : departments.filter(d => d.id === selected)

  return (
    <section className="wrap team-section" id="team">
      <div className="team-head">
        <div>
          <div className="label">People behind Digital Growth</div>
          <h2>My <em>team</em></h2>
        </div>
        <p className="team-lead">
          We have <span className="team-highlight">18+</span> <strong>dedicated specialists</strong> across performance marketing, development, SEO, design, content, editing, GMB, and client calling - <strong>every member brings 3+ years of experience.</strong>
        </p>
      </div>

      <div className="org-shell">
        <aside className="org-sidebar" aria-label="Filter team by department">
          {filters.map(item => (
            <button
              type="button"
              key={item.id}
              className={`org-filter${selected === item.id ? ' is-active' : ''}`}
              onClick={() => setSelected(item.id)}
              aria-pressed={selected === item.id}
            >
              {item.label}
            </button>
          ))}
        </aside>

        <div className="org-canvas">
          {showTop && (
            <div className="org-top-tier">
              <div className="org-tier-badge">Performance Marketing</div>
              <div className="org-top-row">
                {leadership.map(person => (
                  <PersonCard person={person} isTop key={person.name} />
                ))}
              </div>
              {visibleDepts.length > 0 && (
                <div className="org-trunk" aria-hidden="true">
                  <span className="org-trunk-v" />
                  <span className="org-trunk-h" />
                </div>
              )}
            </div>
          )}

          {visibleDepts.length > 0 && (
            <div className={`org-branches${selected !== 'all' ? ' is-single' : ''}`}>
              {visibleDepts.map(dept => (
                <article className="org-branch" key={dept.id}>
                  <span className="org-branch-stem" aria-hidden="true" />
                  <div className="org-leads">
                    {dept.leads.map(lead => (
                      <PersonCard person={lead} key={lead.name} />
                    ))}
                  </div>
                  <span className="org-sub-stem" aria-hidden="true" />
                  <div className="org-pod">
                    <span className="org-pod-label">{dept.name}</span>
                    <div className="org-pod-grid">
                      {dept.members.map(member => (
                        <PersonCard person={member} compact key={member.name} />
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
