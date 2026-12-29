import { useEffect, useRef } from 'react'
import { me } from '../content.js'
import { earn } from '../badges.js'

// Shows the CV on the page. It uses pictures of the pages because phones do not show a PDF inside a page.
export default function CvDialog({ open, onClose }) {
  const box = useRef(null)
  const pages = useRef(null)

  useEffect(() => {
    if (!open) return box.current.close()
    box.current.showModal()
    pages.current.scrollTop = 0
    earn('cv')
  }, [open])

  return (
    <dialog
      ref={box} className="popup cv" aria-labelledby="cv-title" onClose={onClose}
      onClick={(e) => e.target === box.current && onClose()}
    >
      <div>
        <header>
          <h3 id="cv-title">My CV</h3>
          <div className="actions">
            <a className="btn ghost" href={me.cvFile} target="_blank" rel="noopener">Open PDF</a>
            <a className="btn ghost" href={me.cvFile} download>Download</a>
            <button className="btn ghost" onClick={onClose}>Close</button>
          </div>
        </header>
        <div className="cv-pages" ref={pages} tabIndex="0" role="group" aria-label="CV pages">
          {open && me.cvPages.map((src, i) => (
            <img key={src} src={src} width="1406" height="1988" alt={`CV of ${me.name}, page ${i + 1} of ${me.cvPages.length}. Open the PDF to read it as text.`} />
          ))}
        </div>
      </div>
    </dialog>
  )
}
