import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Modal from './components/Modal.jsx'
import Contact from './components/Contact.jsx'
import ManamEvents from './components/ManamEvents.jsx'
import Team from './components/Team.jsx'
import { Projects, Expertise, Experience, Creative } from './components/Sections.jsx'

export default function App() {
  const [modal, setModal] = useState(null)

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Projects onSelect={index => setModal({ type: 'project', index })} />
        <Expertise />
        <Experience />
        <Team />
        <Creative />
        <ManamEvents />
        <Contact />
      </main>
      <footer className="wrap">
        <span>© Sai Dileep Pydipati</span>
        <a href="#home">Back to top</a>
      </footer>
      <Modal content={modal} open={setModal} onClose={() => setModal(null)} />
    </>
  )
}
