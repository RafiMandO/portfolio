# Ahsan Al Rafi portfolio

React, Vite and three.js. One small server function sends the contact form. There is no database.

## Run it on your computer

1. Install Node.js 22 or newer from https://nodejs.org
2. Open this folder in VS Code, then open the terminal and run:

```
npm install
npm run dev
```

3. Open the address it prints (usually http://localhost:5173). Changes show up as you save.

`npm run build` makes the finished site in `dist`. `npm run preview` lets you look at it.

## Put it online with Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New > Project** and import the repository. The settings are read from `vercel.json` (Vite, `npm run build`, `dist`).
3. Under **Environment Variables** add the values from the table below, then press **Deploy**.

Every push to `main` updates the live site. If you change an environment variable later, redeploy once so the site picks it up.

## Contact form

`api/contact.js` is a Vercel Function. It checks each message on the server and sends it through [Resend](https://resend.com). There is no database: messages only go to your inbox, and pressing Reply answers the visitor.

| Variable | Needed | What it is |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | From https://resend.com/api-keys, with **Sending access** only |
| `CONTACT_TO_EMAIL` | Yes | Where messages arrive. Until you verify a domain in Resend, this must be the address you signed up to Resend with |
| `CONTACT_FROM_EMAIL` | No | A sender on a domain verified in Resend, such as `Portfolio <hello@your-domain.com>` |

Keep the key only in Vercel. Never put it in the code or in a chat.

Spam protection: a hidden field that only bots fill in, a check that the message comes from this website, length limits, and 5 messages per visitor every 10 minutes. That count is kept separately by each running copy of the function, so also add a rule in Vercel, which the free plan includes: **Firewall > Configure > New Rule**, If **Request Path** equals `/api/contact`, Then **Rate Limit**, 600 seconds, 5 requests, key **IP**. Save, then **Review Changes > Publish**.

To try the form on your computer, copy `.env.example` to `.env.local`, fill it in and run `npx vercel dev`. With `npm run dev` the page works but the form cannot send.

## Change the content

All the text and links are in `src/content.js`.

| I want to | Do this |
| --- | --- |
| Add my CV | Put `cv.pdf` in `public`, then set `cvFile: 'cv.pdf'` in `src/content.js`. Leave your home address and phone number off it if you do not want them public. |
| Mark a project as finished | Change `status`, and fill in `repo` and `live`. The buttons appear on their own. |
| Remove a project's small preview or sticker | Set `demo: ''` or `sticker: ''` |
| Add a project | Copy one block in `projects.list` |
| Change skills, education or links | Edit those lists |
| Change my photo | Replace `src/assets/me-color.webp` and `me-print.webp` (both 1056 x 1227, background cut out, same position in both) |
| Change the stickers on the laptop | Edit `skills.wall`. Each one is a drawing name and a label |
| Draw a new sticker | Add it to `src/stickers/art.jsx`, in a 100 x 100 box. The white edge is added for you |
| Change the big sentence | Edit `about`. A word in [brackets] becomes a small sticker |
| Change colors | Top of `src/styles.css`. The 3D colors are in `src/scene/parts.js` |
| Change how the 3D core moves | `src/scene/keyframes.js`, one line per section |

Save the change, then:

```
git add .
git commit -m "Update content"
git push
```

## Use your own domain later

In Vercel open the project's **Settings > Domains**, add the domain and follow the DNS steps it shows. HTTPS is set up for you.

## Folders

```
src/content.js      all text and links
src/components/     one file per page section
src/demos/          the three small project previews
src/stickers/       the sticker drawings and how they move
src/scene/          the 3D core
src/assets/         the cut out photo and the still picture used when 3D is not available
public/             favicon, share picture, later your CV
api/contact.js      sends the contact form
shared/message.js   the form rules, used by the page and the server
vercel.json         Vercel settings and security headers
.env.example        the settings the form needs
```
