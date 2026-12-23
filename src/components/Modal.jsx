import { useEffect, useRef } from 'react'
import { categories, images, projects } from '../data.js'

function ProjectDetail({ index }) {
  const [name, category, , story, services, url] = projects[index]
  const href = url ? (url.startsWith('http') ? url : `https://${url}`) : ''
  return (
    <>
      <img alt="" src={images[index]} />
      <small>{category}</small>
      <h2>{name}</h2>
      <p>{story}</p>
      <small>Services</small>
      <p>{services}</p>
      {href && <a className="btn" target="_blank" rel="noopener noreferrer" href={href}>{href.includes('instagram.com') ? 'Visit Instagram' : 'Visit website'}</a>}
    </>
  )
}

function Category({ index, open }) {
  const [name, ids] = categories[index]
  return (
    <>
      <h2>{name}</h2>
      {ids.map(n => (
        <div className="row" key={n}>
          <button onClick={() => open({ type: 'project', index: n })}>{projects[n][0]}</button>
        </div>
      ))}
    </>
  )
}

export default function Modal({ content, open, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!content) { if (dialog.open) dialog.close(); return }
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
  }, [content])

  return (
    <dialog ref={ref} onClose={onClose} onClick={e => e.target === ref.current && onClose()}>
      <button className="close" aria-label="Close" onClick={onClose}>×</button>
      <article>
        {content?.type === 'project' && <ProjectDetail index={content.index} />}
        {content?.type === 'category' && <Category index={content.index} open={open} />}
      </article>
    </dialog>
  )
}
