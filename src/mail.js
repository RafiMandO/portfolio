import { me } from './content.js'

const text = encodeURIComponent

// Opens whatever mail app the device has.
export const appLink = (subject, body = '') =>
  `mailto:${me.email}?subject=${text(subject)}${body && `&body=${text(body)}`}`

// Many computers have no mail app set up, so with a mouse we open Gmail in a new tab.
// Phones and tablets open their mail app.
export function mailLink(subject, body = '') {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return { href: appLink(subject, body) }
  return {
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${text(me.email)}&su=${text(subject)}${body && `&body=${text(body)}`}`,
    target: '_blank',
    rel: 'noopener noreferrer',
  }
}
