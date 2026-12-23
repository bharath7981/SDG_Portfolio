import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const links = [['home', 'Home'], ['expertise', 'Expertise'], ['projects', 'Projects'], ['experience', 'Experience'], ['creative', 'Creative']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      let id = 'home'
      document.querySelectorAll('section[id]').forEach(s => {
        if (s.getBoundingClientRect().top < window.innerHeight * 0.42) id = s.id
      })
      setActive(id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#home">SDP<span>.</span></a>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{label}</a>
          ))}
        </nav>
        <a className="btn" href="#contact">Contact Me</a>
        <button id="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon d="M2 6H22M2 12H22M2 18H22" />
        </button>
      </div>
    </header>
  )
}
