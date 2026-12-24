// POST /api/contact: checks a contact form message and emails it through Resend.
// Settings come from environment variables. See .env.example.
import { checkMessage } from '../shared/message.js'

const WINDOW = 10 * 60 * 1000
const LIMIT = 5
const MAX_BYTES = 20_000
const recent = new Map()

// Counts per running copy of this function, so it only slows down simple floods.
// The Vercel Firewall rule described in the README covers the rest.
function tooMany(ip) {
  const now = Date.now()
  for (const [key, times] of recent) {
    if (now - times.at(-1) > WINDOW) recent.delete(key)
  }
  const times = (recent.get(ip) || []).filter((t) => now - t < WINDOW)
  if (times.length >= LIMIT) return true
  recent.set(ip, [...times, now])
  return false
}

const reply = (status, body, headers) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })

// A browser sends Origin with every form post. Other websites are turned away.
function sameSite(request) {
  try {
    return new URL(request.headers.get('origin')).host === request.headers.get('host')
  } catch {
    return false
  }
}

export async function POST(request) {
  if (!sameSite(request)) return reply(403, { error: 'This form only works on the website itself.' })
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return reply(415, { error: 'The message was sent in the wrong format.' })
  }

  let data
  try {
    const text = await request.text()
    if (text.length > MAX_BYTES) return reply(413, { error: 'The message is too long.' })
    data = JSON.parse(text)
  } catch {
    return reply(400, { error: 'The message could not be read.' })
  }

  const { values, errors, bot } = checkMessage(data)
  if (bot) return reply(400, { error: 'The message was not sent. Please use the email address instead.' })
  if (Object.keys(errors).length) return reply(422, { error: 'Please check the marked fields.', fields: errors })

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (tooMany(ip)) {
    return reply(429, { error: 'Too many messages in a short time. Please try again in 10 minutes.' }, { 'Retry-After': '600' })
  }

  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to } = process.env
  const from = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>'
  if (!key || !to) {
    console.error('Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set')
    return reply(503, { error: 'The form is not available right now. Please use the email address instead.' })
  }

  const failed = () => reply(502, { error: 'The message could not be sent. Please try again or use the email address.' })
  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        // Resend sends the same message only once, even if the request is repeated.
        ...(values.id && { 'Idempotency-Key': `contact-${values.id}` }),
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `Portfolio: ${values.subject}`,
        text: `Name: ${values.name}\nEmail: ${values.email}\nSubject: ${values.subject}\n\n${values.message}\n`,
      }),
      signal: AbortSignal.timeout(8000),
    })
    const result = await sent.json().catch(() => ({}))
    if (!sent.ok || !result.id) {
      console.error('Contact form: Resend refused the message', sent.status, result.name)
      return failed()
    }
    return reply(200, { ok: true })
  } catch (error) {
    console.error('Contact form: Resend could not be reached', error.name)
    return failed()
  }
}
