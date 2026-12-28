import { skills } from '../content.js'
import Sticker from '../stickers/Sticker.jsx'
import { useProgress } from '../useProgress.js'
import { useZoom } from '../useZoom.js'

// Small fixed offsets, so the stickers look placed by hand.
const nudge = [[2, -6, -9], [-3, 7, 7], [4, -3, -5], [-2, 5, 11], [3, -7, -12], [-4, 4, 6], [-3, 5, 10], [4, -6, -7]]

// On a computer the sticker wall first fills the screen, then shrinks into a laptop lid.
// On a phone the lid opens instead.
export default function StickerWall() {
  const zoom = useZoom()
  const ref = useProgress(1, 1)
  return (
    <section id="skills" className="skills" data-scene="skills" ref={zoom}>
      <div className="wrap">
        <div className="head">
          <h2>{skills.heading}</h2>
          <p className="mouse">{skills.hint}</p>
          <p className="touch">{skills.hintTouch}</p>
        </div>
        <div className="laptop" ref={ref}>
          <div className="lid">
            {skills.wall.map(([id, label], i) => {
              const [x, y, turn] = nudge[(i * 3 + (i >> 3)) % nudge.length]
              return <Sticker key={id} id={id} label={label} drag style={{ '--c': i % 6, '--r': Math.floor(i / 6), '--c3': i % 3, '--r3': Math.floor(i / 3), '--dx': `${x}%`, '--dy': `${y}%`, '--turn': `${turn}deg` }} />
            })}
          </div>
          <div className="base" />
        </div>
        <dl>
          {skills.groups.map((g) => (
            <div key={g.name}>
              <dt>{g.name}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
