import { useRef, useState } from 'react'
import { me } from '../content.js'
import { mailLink } from '../mail.js'
import { checkMessage, limits } from '../message.js'

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name' },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', full: true },
  { name: 'message', label: 'Message', full: true, tag: 'textarea' },
]
const problem = 'The message could not be sent from here.'

// FormSubmit emails the message to me.email. It answers with the text "true" or "false".
async function deliver({ name, email, subject, message }) {
  const answer = await fetch(`https://formsubmit.co/ajax/${me.email}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ name, email, subject, message, _subject: `Portfolio: ${subject}`, _replyto: email, _template: 'table' }),
    signal: AbortSignal.timeout(20000),
  })
  const body = await answer.json().catch(() => ({}))
  if (answer.ok && String(body.success) === 'true') return true
  console.warn('FormSubmit did not accept the message:', body.message || answer.status)
  return false
}

// If sending fails, the visitor can send the same words as a normal email.
const backup = ({ name, subject, message }) => mailLink(subject, `${message}\n\n${name}`)

export default function ContactForm() {
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [sending, setSending] = useState(false)
  const busy = useRef(false)

  function show(form, found) {
    setErrors(found)
    form.elements[Object.keys(found)[0]]?.focus()
  }

  async function send(e) {
    e.preventDefault()
    if (busy.current) return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const { values, errors: found, bot } = checkMessage(data)
    setResult(null)
    show(form, found)
    if (Object.keys(found).length) return
    if (bot) return setResult({ ok: false, text: problem })

    busy.current = true
    setSending(true)
    try {
      if (await deliver(values)) {
        form.reset()
        setResult({ ok: true, text: 'Thank you. Your message was sent.' })
      } else {
        setResult({ ok: false, text: problem, mail: backup(values) })
      }
    } catch {
      setResult({ ok: false, text: 'Could not reach the mail service.', mail: backup(values) })
    } finally {
      busy.current = false
      setSending(false)
    }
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
      <div className="trap" aria-hidden="true">
        <label htmlFor="contact-fax">Leave this empty</label>
        <input id="contact-fax" name="fax" tabIndex="-1" autoComplete="off" />
      </div>
      <div className="full send">
        <button className="btn" disabled={sending}>{sending ? 'Sending' : 'Send message'}</button>
        <p className="result" role="status" data-ok={result?.ok}>
          {result?.text}
          {result?.mail && <> <a {...result.mail}>Send it as an email instead</a></>}
        </p>
      </div>
    </form>
  )
}
