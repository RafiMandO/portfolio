import { useState } from 'react'

const rows = ['A', 'B', 'C', 'D', 'E']
const perRow = 8
const price = 250
const taken = ['A3', 'A4', 'B6', 'C1', 'C2', 'C5', 'D7', 'D8', 'E4']

export default function Seats() {
  const [sold, setSold] = useState(taken)
  const [picked, setPicked] = useState([])
  const [message, setMessage] = useState('')

  function pick(seat) {
    setMessage('')
    setPicked(picked.includes(seat) ? picked.filter((s) => s !== seat) : [...picked, seat].sort())
  }
  function book() {
    setSold([...sold, ...picked])
    setMessage(`Booked ${picked.join(', ')}`)
    setPicked([])
  }
  function reset() {
    setSold(taken)
    setPicked([])
    setMessage('')
  }

  return (
    <div className="seats">
      <p className="figure">Tk {(picked.length * price).toLocaleString('en')} <span>for {picked.length} {picked.length === 1 ? 'seat' : 'seats'}</span></p>
      <p className="screen">Stage</p>
      <div className="grid">
        {rows.flatMap((r) => Array.from({ length: perRow }, (_, i) => `${r}${i + 1}`)).map((seat) => (
          <button
            key={seat}
            disabled={sold.includes(seat)}
            aria-pressed={picked.includes(seat)}
            aria-label={`Seat ${seat}${sold.includes(seat) ? ', taken' : ''}`}
            onClick={() => pick(seat)}
          >{seat}</button>
        ))}
      </div>
      <div className="foot">
        <button disabled={!picked.length} onClick={book}>Book seats</button>
        <button onClick={reset}>Start over</button>
        <span role="status">{message}</span>
      </div>
    </div>
  )
}
