import { useState } from 'react'

const start = [
  { title: 'Introduction to Algorithms', by: 'Cormen et al.', out: false },
  { title: 'Clean Code', by: 'Robert C. Martin', out: true },
  { title: 'The C Programming Language', by: 'Kernighan, Ritchie', out: false },
  { title: 'Operating System Concepts', by: 'Silberschatz et al.', out: false },
  { title: 'Design Patterns', by: 'Gamma et al.', out: true },
]

export default function Library() {
  const [books, setBooks] = useState(start)
  const [query, setQuery] = useState('')
  const found = books.filter((b) => `${b.title} ${b.by}`.toLowerCase().includes(query.trim().toLowerCase()))
  const toggle = (book) => setBooks(books.map((b) => (b === book ? { ...b, out: !b.out } : b)))

  return (
    <div className="library">
      <p className="figure">{books.filter((b) => !b.out).length} <span>of {books.length} on the shelf</span></p>
      <input id="lib-search" type="search" aria-label="Search books" placeholder="Search title or author" value={query} onChange={(e) => setQuery(e.target.value)} />
      <ul className="rows">
        {found.map((b) => (
          <li key={b.title}>
            <span>{b.title}<small>{b.by}</small></span>
            <span data-out={b.out}>{b.out ? 'On loan' : 'In'}</span>
            <button aria-label={`${b.out ? 'Return' : 'Lend'} ${b.title}`} onClick={() => toggle(b)}>{b.out ? 'Return' : 'Lend'}</button>
          </li>
        ))}
        {!found.length && <li>No book matches that search.</li>}
      </ul>
    </div>
  )
}
