import { useRef, useState } from 'react'
import { checkMessage, limits } from '../../shared/message.js'

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name' },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', full: true },
  { name: 'message', label: 'Message', full: true, tag: 'textarea' },
]
const newId = () => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`

export default function ContactForm() {
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [sending, setSending] = useState(false)
  const busy = useRef(false)
  const last = useRef({ text: '', id: '' })

  function show(form, found) {
    setErrors(found)
    form.elements[Object.keys(found)[0]]?.focus()
  }

  async function send(e) {
    e.preventDefault()
    if (busy.current) return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const found = checkMessage(data).errors
    setResult(null)
    show(form, found)
    if (Object.keys(found).length) return

    // Trying the same message again keeps its id, so it can never arrive twice.
    const text = JSON.stringify(data)
    if (last.current.text !== text) last.current = { text, id: newId() }

    busy.current = true
    setSending(true)
    try {
      const answer = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, id: last.current.id }),
        signal: AbortSignal.timeout(20000),
      })
      const body = await answer.json().catch(() => ({}))
      if (answer.ok && body.ok) {
        form.reset()
        setResult({ ok: true, text: 'Thank you. Your message was sent.' })
      } else {
        if (body.fields) show(form, body.fields)
        setResult({ ok: false, text: body.error || 'The message could not be sent. Please use the email address instead.' })
      }
    } catch {
      setResult({ ok: false, text: 'Could not reach the server. Check your connection and try again.' })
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
        <p className="result" role="status" data-ok={result?.ok}>{result?.text}</p>
      </div>
    </form>
  )
}
