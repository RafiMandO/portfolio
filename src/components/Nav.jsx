import { useEffect, useState } from 'react'
import { me } from '../content.js'
import Badges from './Badges.jsx'
import Terminal from './Terminal.jsx'
import Roll from './Roll.jsx'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['gaming', 'Gaming'],
  ['contact', 'Contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main > section').forEach((s) => seen.observe(s))
    return () => seen.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('locked', open)
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="nav" data-open={open}>
      <a className="brand" href="#top" onClick={() => setOpen(false)}>{me.name}</a>
      <div className="tools">
        <Terminal />
        <Badges />
        <button className="menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <nav id="menu" aria-label="Sections">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>
            <Roll>{label}</Roll>
          </a>
        ))}
      </nav>
    </header>
  )
}
