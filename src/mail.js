import { me } from './content.js'

// Many computers have no mail app set up, so a mailto: link does nothing there.
// With a mouse we open Gmail in a new tab. Phones and tablets open their mail app.
export function mailLink(subject, body = '') {
  const s = encodeURIComponent(subject)
  const b = encodeURIComponent(body)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return {
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(me.email)}&su=${s}${b && `&body=${b}`}`,
      target: '_blank',
      rel: 'noopener noreferrer',
    }
  }
  return { href: `mailto:${me.email}?subject=${s}${b && `&body=${b}`}` }
}
