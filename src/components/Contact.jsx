import { useState } from 'react'
import { contact, me, socials } from '../content.js'
import Sticker from '../stickers/Sticker.jsx'
import ContactForm from './ContactForm.jsx'
import CvButton from './CvButton.jsx'
import Icon from './Icon.jsx'
import Roll from './Roll.jsx'

const mail = `mailto:${me.email}?subject=${encodeURIComponent(contact.mailSubject)}`

export default function Contact() {
  const [note, setNote] = useState('')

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
        <div className="big">
          <h2 aria-label={contact.big}>
            {[...contact.big].map((c, i) => <span key={i} aria-hidden="true">{c === ' ' ? '\u00a0' : c}</span>)}
          </h2>
          <Sticker id="rickshaw" drag />
        </div>
        <div className="row">
          <div>
            <p>{contact.text}</p>
            <p className="address">{me.email}</p>
            <div className="actions">
              <a className="btn" href={mail}>Write an email</a>
              <button className="btn ghost" onClick={copy}>Copy address</button>
              <CvButton />
            </div>
            <p className="note" role="status">{note}</p>
          </div>
          <ContactForm />
        </div>
        <ul className="socials">
          <li><a href={mail} aria-label={`Email ${me.name}`}><Icon name="email" /><Roll>Email</Roll></a></li>
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${me.name} on ${s.name}, opens in a new tab`}>
                <Icon name={s.icon} /><Roll>{s.name}</Roll>
              </a>
            </li>
          ))}
        </ul>
        <footer>
          <p>{me.name}, {me.location}</p>
          <a href="#top">Back to top</a>
        </footer>
      </div>
    </section>
  )
}
