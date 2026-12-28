import photo from '../assets/me.webp'
import { about, me } from '../content.js'
import { usePinned } from '../usePinned.js'

// The violet poster first fills the screen. Scrolling closes it into a frame,
// and the text about me appears next to it.
export default function About() {
  const ref = usePinned()
  return (
    <section id="about" className="about" data-scene="about" ref={ref}>
      <div className="stage">
        <div className="words">
          <h2>About</h2>
          <p>{about}</p>
        </div>
        <div className="poster">
          <p aria-hidden="true">{me.goal}</p>
          <img src={photo} width="1056" height="1227" alt={`${me.name} holding a game controller`} />
        </div>
      </div>
    </section>
  )
}
