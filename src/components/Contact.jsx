import { useEffect, useRef, useState } from 'react'
import { contact, me, socials } from '../content.js'
import { earn } from '../badges.js'
import { useProgress } from '../useProgress.js'
import Wordmark from './Wordmark.jsx'
import ContactForm from './ContactForm.jsx'
import CvButton from './CvButton.jsx'
import EmailDialog from './EmailDialog.jsx'
import Icon from './Icon.jsx'
import Roll from './Roll.jsx'

// The page ends on big letters that rise one by one.
export default function Contact() {
  const end = useProgress(1, 0.96)
  const [note, setNote] = useState('')
  const [asking, setAsking] = useState(false)

  const foot = useRef(null)

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && earn('end'))
    seen.observe(foot.current)
    return () => seen.disconnect()
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email)
      setNote('Address copied')
    } catch {
      setNote('Could not copy. Select the address above instead.')
    }
  }

  return (
    <section id="contact" className="contact" data-scene="contact">
      <div className="wrap">
        <h2 className="sr">Contact</h2>
        <div className="row">
          <div>
            <p className="pitch">{contact.text}</p>
            <p className="address">{me.email}</p>
            <div className="actions">
              <button className="btn" onClick={() => setAsking(true)}>Write an email</button>
              <button className="btn ghost" onClick={copy}>Copy address</button>
              <CvButton />
            </div>
            <p className="note" role="status">{note}</p>
          </div>
          <ContactForm />
        </div>
        <ul className="socials">
          <li><button onClick={() => setAsking(true)} aria-haspopup="dialog"><Icon name="email" /><Roll>Email</Roll></button></li>
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${me.name} on ${s.name}, opens in a new tab`}>
                <Icon name={s.icon} /><Roll>{s.name}</Roll>
              </a>
            </li>
          ))}
        </ul>
        <div className="big" ref={end} aria-hidden="true">
          <Wordmark>{contact.big}</Wordmark>
        </div>
        <EmailDialog open={asking} onClose={() => setAsking(false)} />
        <footer ref={foot}>
          <p>{me.name}, {me.location}</p>
          <a href="#top">Back to top</a>
        </footer>
      </div>
    </section>
  )
}
