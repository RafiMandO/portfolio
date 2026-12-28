import { useSyncExternalStore } from 'react'
import { me } from '../content.js'
import CvButton from './CvButton.jsx'
import Wordmark from './Wordmark.jsx'

const narrow = matchMedia('(max-width: 800px), (max-aspect-ratio: 1)')
const watch = (tell) => {
  narrow.addEventListener('change', tell)
  return () => narrow.removeEventListener('change', tell)
}

export default function Hero() {
  const small = useSyncExternalStore(watch, () => narrow.matches)
  const [first, ...rest] = me.name.split(' ')
  return (
    <section id="top" className="hero" data-scene="hero">
      <h1 aria-label={me.name}>
        {small ? [first, rest.join(' ')].map((row) => <Wordmark key={row}>{row}</Wordmark>) : <Wordmark>{me.name}</Wordmark>}
      </h1>
      <div className="opening">
        <p className="lead">{me.title}</p>
        <div className="actions">
          <a className="btn" href="#contact">Contact me</a>
          <CvButton />
        </div>
      </div>
      <p className="corner">{me.location}</p>
      <p className="corner end">{me.goal}</p>
    </section>
  )
}
