import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { stats } from '../data.js'

export default function Stats() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let frame
    const count = t => {
      const f = reduced ? 1 : Math.max(0, Math.min(1, (t - start) / 900))
      setProgress(1 - (1 - f) ** 3)
      if (f < 1) frame = requestAnimationFrame(count)
    }
    frame = requestAnimationFrame(count)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="strip">
      <div className="wrap stats">
        {stats.map(([n, suffix, label, d]) => (
          <div className="stat" key={label}>
            <Icon d={d} />
            <div>
              <b>{Math.round(n * progress).toLocaleString('en-US')}{suffix}</b>
              <small>{label}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
