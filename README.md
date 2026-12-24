# Ahsan Al Rafi portfolio

React, Vite and three.js. There is no server or database to look after.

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
3. Press **Deploy**. No environment variables are needed.

Every push to `main` updates the live site.

## Contact form

The form sends messages through [FormSubmit](https://formsubmit.co), a free service that emails them to the address in `me.email` in `src/content.js`. It needs no account, key or database. FormSubmit keeps a copy of each message for 30 days.

The first message from a new site address, or to a new email address, does not arrive. FormSubmit sends an **Activate Form** email instead. Click the link in it once and the form works from then on. Do this again if you change the email address or move to your own domain.

A hidden field that only bots fill in, plus FormSubmit's own filters, keep spam down. The form says "sent" only when FormSubmit confirms it. If it does not, the visitor gets a link to send the same words as a normal email.

The email buttons open Gmail on a computer and the mail app on a phone. See `src/mail.js`.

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
src/message.js      the contact form rules
vercel.json         Vercel settings and security headers
```
