import { about } from '../content.js'
import Sticker from '../stickers/Sticker.jsx'
import { useProgress } from '../useProgress.js'

// The words light up one by one as you scroll.
export default function Statement() {
  const ref = useProgress(0.85, 0.8)
  const words = about.split(' ')
  return (
    <section id="about" className="statement" data-scene="statement">
      <div className="wrap">
        <h2 className="sr">About me</h2>
        <p ref={ref} style={{ '--n': words.length }}>
          {words.map((w, i) => {
            const sticker = w.match(/^\[(\w+)\]$/)
            return (
              <span key={i} style={{ '--i': i }}>
                {i > 0 && ' '}
                {sticker ? <Sticker id={sticker[1]} /> : <span className="word">{w}</span>}
              </span>
            )
          })}
        </p>
      </div>
    </section>
  )
}
