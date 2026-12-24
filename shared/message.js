// The rules for a contact message. The form and the server both use them.
export const limits = { name: 80, email: 254, subject: 120, message: 4000 }

const EMAIL = /^[^\s@<>(),;:"[\]\\]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/i
const oneLine = (x) => (typeof x === 'string' ? x.replace(/[\p{Cc}\u2028\u2029]+/gu, ' ').trim() : '')
const manyLines = (x) => (typeof x === 'string' ? x.replace(/\r\n?/g, '\n').replace(/[^\P{Cc}\n\t]/gu, '').trim() : '')

export function checkMessage(input) {
  const data = input && typeof input === 'object' ? input : {}
  const values = {
    name: oneLine(data.name),
    email: oneLine(data.email),
    subject: oneLine(data.subject),
    message: manyLines(data.message),
    id: /^[\w-]{8,64}$/.test(data.id) ? data.id : '',
  }
  const errors = {}
  if (!values.name) errors.name = 'Please enter your name.'
  if (!EMAIL.test(values.email)) errors.email = 'Please enter a valid email address.'
  if (!values.subject) errors.subject = 'Please enter a subject.'
  if (values.message.length < 10) errors.message = 'Please write at least 10 characters.'
  for (const field in limits) {
    if (values[field].length > limits[field]) errors[field] = `Please keep this under ${limits[field]} characters.`
  }
  // People never see the "fax" field, so only bots fill it in.
  return { values, errors, bot: Boolean(data.fax) }
}
