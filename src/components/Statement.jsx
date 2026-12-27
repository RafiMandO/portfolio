import { about } from '../content.js'
import Sticker from '../stickers/Sticker.jsx'

export default function Statement() {
  const words = about.split(' ')
  return (
    <section id="about" className="statement" data-scene="statement">
      <div className="wrap">
        <h2 className="sr">About me</h2>
        <p>
          {words.map((w, i) => {
            const sticker = w.match(/^\[(\w+)\]$/)
            return (
              <span key={i}>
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
