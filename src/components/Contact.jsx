import { useState } from 'react'
import Icon from './Icon.jsx'
import { contact } from '../data.js'

const services = [
  'SEO, AEO & GEO',
  'Google Ads & Meta Ads',
  'Branding & Web Development',
  'Social Media & AI Content',
  'Video Editing & Graphic Designing',
  'Full-Time / Advisory Role',
  'General Enquiry',
]

const icons = {
  mail: 'M3 5h18v14H3ZM3 7l9 6 9-6',
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z',
  pin: 'M12 21s-7-5.7-7-11a7 7 0 0 1 14 0c0 5.3-7 11-7 11ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
}

function buildMessage({ name, email, service, message }) {
  return [
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${service}`,
    '',
    message,
  ].join('\n')
}

function gmailComposeUrl({ to, subject = '', body = '' }) {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to })
  if (subject) params.set('su', subject)
  if (body) params.set('body', body)
  return `https://mail.google.com/mail/?${params.toString()}`
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: services[0],
    message: '',
  })
  const [status, setStatus] = useState({ type: 'idle', text: '' })

  const telDigits = contact.phone.replace(/[^+\d]/g, '')

  const quickActions = [
    {
      key: 'email',
      label: 'Email',
      value: contact.email,
      placeholder: 'Add contact.email in src/data.js',
      href: contact.email
        ? gmailComposeUrl({ to: contact.email, subject: 'Project enquiry' })
        : '',
      icon: icons.mail,
      external: true,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: contact.phone,
      placeholder: 'Add contact.phone in src/data.js',
      href: telDigits ? `tel:${telDigits}` : '',
      icon: icons.phone,
      external: false,
    },
    {
      key: 'office',
      label: 'Office Location',
      value: contact.office,
      placeholder: 'Add contact.office in src/data.js',
      href: contact.office
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.office)}`
        : '',
      icon: icons.pin,
      external: true,
    },
  ]

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (status.type !== 'idle') setStatus({ type: 'idle', text: '' })
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      service: form.service,
      message: form.message.trim(),
    }

    if (!payload.name || !payload.email || !payload.message) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and project details.' })
      return
    }

    if (contact.formEndpoint) {
      setStatus({ type: 'sending', text: 'Sending your message…' })
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error('Request failed')
        setStatus({ type: 'success', text: 'Thanks for reaching out! Your message has been sent.' })
        setForm({ name: '', email: '', service: services[0], message: '' })
        return
      } catch {
        setStatus({
          type: 'error',
          text: contact.email
            ? 'Could not send via the form endpoint right now. Please try the Email quick action on the left.'
            : 'Could not reach the form endpoint. Check contact.formEndpoint in src/data.js.',
        })
        return
      }
    }

    if (contact.email) {
      const url = gmailComposeUrl({
        to: contact.email,
        subject: `${payload.service} enquiry from ${payload.name}`,
        body: buildMessage(payload),
      })
      window.open(url, '_blank', 'noopener,noreferrer')
      setStatus({ type: 'success', text: 'Opening Gmail with a pre-filled draft.' })
      return
    }

    try {
      await navigator.clipboard.writeText(buildMessage(payload))
      setStatus({
        type: 'info',
        text: 'Enquiry copied to clipboard. Add formEndpoint or email in src/data.js to enable direct sending.',
      })
    } catch {
      setStatus({
        type: 'info',
        text: 'Add formEndpoint or email in src/data.js to enable direct sending.',
      })
    }
  }

  return (
    <section className="wrap contact-section" id="contact">
      <div className="split contact-split">
        <div className="contact-info">
          <div className="label">{contact.location}</div>
          <h2>Let’s work <em>together.</em></h2>
          <p className="contact-lead">
            Have a growth goal, campaign, or brand project in mind? Reach out through {contact.agency} or send a quick note using the form.
          </p>

          <div className="quick-actions" aria-label="Direct contact options">
            {quickActions.map(item => (
              <div className={`quick-card${item.href ? '' : ' is-pending'}`} key={item.key}>
                <span className="quick-icon" aria-hidden="true">
                  <Icon d={item.icon} />
                </span>
                <div className="quick-meta">
                  <small>{item.label}</small>
                  {item.href ? (
                    <a
                      className="quick-value"
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="quick-placeholder">{item.placeholder}</span>
                  )}
                </div>
                {item.href && (
                  <div className="quick-btns">
                    <a
                      className="icon-btn"
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      aria-label={`Open ${item.label}`}
                      title={`Open ${item.label}`}
                    >
                      <Icon d={icons.arrow} />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label className="field">
              <span>Your name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                autoComplete="name"
                required
              />
            </label>
            <label className="field">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                autoComplete="email"
                required
              />
            </label>
          </div>

          <label className="field">
            <span>How can I help?</span>
            <select name="service" value={form.service} onChange={handleChange}>
              {services.map(item => (
                <option value={item} key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="field field-grow">
            <span>Project details</span>
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me a little about your business, goals, and timeline…"
              required
            />
          </label>

          <div className="form-footer">
            <button type="submit" className="btn gold" disabled={status.type === 'sending'}>
              {status.type === 'sending' ? 'Sending…' : 'Send Enquiry'}
              <Icon d={icons.arrow} />
            </button>
            {status.type === 'idle' && (
              <span className="form-hint">
                {contact.formEndpoint
                  ? 'Sends directly via form endpoint.'
                  : contact.email
                    ? 'Opens Gmail with a pre-filled draft.'
                    : 'Copies your enquiry until email or endpoint is set.'}
              </span>
            )}
          </div>

          {status.text && (
            <p className={`form-status ${status.type}`} role="status" aria-live="polite">
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
