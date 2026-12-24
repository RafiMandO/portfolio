import { useState } from 'react'

const categories = ['Food', 'Transport', 'Study', 'Other']
const start = [
  { id: 1, name: 'Lunch', amount: 180, category: 'Food' },
  { id: 2, name: 'Bus fare', amount: 60, category: 'Transport' },
  { id: 3, name: 'Printing notes', amount: 120, category: 'Study' },
  { id: 4, name: 'Groceries', amount: 540, category: 'Food' },
]

export default function Expenses() {
  const [items, setItems] = useState(start)
  const total = items.reduce((sum, x) => sum + x.amount, 0)
  const sums = categories.map((c) => [c, items.reduce((s, x) => s + (x.category === c ? x.amount : 0), 0)])

  function add(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = data.get('name').trim()
    const amount = Math.round(Number(data.get('amount')))
    if (!name || !(amount > 0)) return
    setItems([{ id: Date.now(), name, amount, category: data.get('category') }, ...items])
    form.reset()
  }

  return (
    <div className="expenses">
      <p className="figure">Tk {total.toLocaleString('en')} <span>spent</span></p>
      <div className="bars">
        {sums.map(([c, sum]) => (
          <div key={c}>
            <span>{c}</span>
            <i><u style={{ width: `${total ? (sum / total) * 100 : 0}%` }} /></i>
            <span>Tk {sum.toLocaleString('en')}</span>
          </div>
        ))}
      </div>
      <form onSubmit={add}>
        <input id="exp-name" name="name" aria-label="What you bought" placeholder="Item" maxLength="24" required />
        <input id="exp-amount" name="amount" aria-label="Amount in taka" type="number" min="1" max="999999" placeholder="Tk" required />
        <select id="exp-category" name="category" aria-label="Category">
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button>Add</button>
      </form>
      <ul className="rows">
        {items.map((x) => (
          <li key={x.id}>
            <span>{x.name}</span><span>Tk {x.amount.toLocaleString('en')}</span>
            <button aria-label={`Remove ${x.name}`} onClick={() => setItems(items.filter((y) => y !== x))}>Remove</button>
          </li>
        ))}
        {!items.length && <li>Nothing spent yet. Add an item above.</li>}
      </ul>
    </div>
  )
}
