import { useEffect, useRef, useState } from 'react'
import { contact, me } from '../content.js'
import { appLink, mailLink } from '../mail.js'

// Shows the email address. Pressing it starts an email to that address.
export default function EmailDialog({ open, onClose }) {
  const box = useRef(null)
  const [copied, setCopied] = useState('')

  useEffect(() => {
    if (!open) return box.current.close()
    setCopied('')
    box.current.showModal()
  }, [open])

  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email)
      setCopied('Address copied')
    } catch {
      setCopied('Could not copy. Select the address instead.')
    }
  }

  return (
    <dialog
      ref={box} className="popup" aria-labelledby="popup-title" onClose={onClose}
      onClick={(e) => e.target === box.current && onClose()}
    >
      <div>
        <h3 id="popup-title">Email me</h3>
        <a className="popup-address" {...mailLink(contact.mailSubject)} onClick={onClose}>{me.email}</a>
        <p>Press the address to write to me.</p>
        <div className="actions">
          <a className="btn ghost" href={appLink(contact.mailSubject)}>Use my mail app</a>
          <button className="btn ghost" onClick={copy}>Copy address</button>
          <button className="btn ghost" onClick={onClose}>Close</button>
        </div>
        <p className="note" role="status">{copied}</p>
      </div>
    </dialog>
  )
}
