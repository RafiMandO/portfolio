import { useState } from 'react'
import { mailLink } from '../mail.js'
import { checkMessage, limits } from '../message.js'

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name' },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', full: true },
  { name: 'message', label: 'Message', full: true, tag: 'textarea' },
]
const LONGEST_LINK = 6000

function start({ href, target, rel }) {
  const link = document.createElement('a')
  Object.assign(link, { href, target: target || '', rel: rel || '' })
  link.click()
}

// The form writes the email. The visitor sends it from their own mailbox.
export default function ContactForm() {
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    const { values, errors: found } = checkMessage(Object.fromEntries(new FormData(form)))
    setErrors(found)
    setResult(null)
    const first = Object.keys(found)[0]
    if (first) return form.elements[first].focus()

    const body = `${values.message}\n\n${values.name}\n${values.email}`
    let mail = mailLink(values.subject, body)
    let text = 'Your email is ready. Press Send there to finish.'
    if (mail.href.length > LONGEST_LINK) {
      // Mail links have a length limit, so a very long message is copied instead.
      navigator.clipboard?.writeText(body).catch(() => {})
      mail = mailLink(values.subject)
      text = 'Your message is long, so it was copied. Paste it into the email, then press Send.'
    }
    start(mail)
    setResult({ text, mail })
  }

  return (
    <form className="form" onSubmit={send} noValidate aria-label="Contact form">
      {fields.map(({ name, label, full, tag: Tag = 'input', ...rest }) => (
        <div key={name} className={full ? 'full' : undefined}>
          <label htmlFor={`contact-${name}`}>{label}</label>
          <Tag
            id={`contact-${name}`} name={name} maxLength={limits[name]} required {...rest}
            aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
          />
          {errors[name] && <p className="error" id={`contact-${name}-error`}>{errors[name]}</p>}
        </div>
      ))}
      <div className="full send">
        <button className="btn">Send message</button>
        <p className="result" role="status">
          {result && <>{result.text} <a {...result.mail}>Open it again</a></>}
        </p>
      </div>
    </form>
  )
}
