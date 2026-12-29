// Everything written on the site lives in this file.
// Edit the text here, save, commit and push: the site rebuilds itself.

export const me = {
  name: 'Ahsan Al Rafi',
  title: 'CSE undergrad who builds software',
  location: 'Dhaka, Bangladesh',
  goal: 'Open to jobs and internships',
  poster: ['Game paused.', "Let's build."], // the big line next to the photo
  posterButton: 'Work with me',
  email: 'ahsanalrafi.bd@gmail.com',

  // The CV button shows the page pictures in a pop-up. The PDF is for opening and downloading.
  // All three files are in the "public" folder. Change the PDF and the pictures together.
  cvFile: 'Ahsan-Al-Rafi-CV.pdf',
  cvPages: ['cv-1.webp', 'cv-2.webp'],
}

export const socials = [
  { name: 'GitHub', icon: 'github', url: 'https://github.com/RafiMandO' },
  { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/AhsanAlRafi/' },
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/a_rafi.exe/' },
]

export const about =
  "I'm a CSE student at AIUB in Dhaka. I write Python and C# first, then C++, Java and PHP, with SQL databases behind them. This semester break I plan to build three projects: an expense tracker, a library manager and an event booking site."

// Short facts above the text about me.
export const facts = [
  ['Based in', 'Dhaka'],
  ['Studying', 'CSE at AIUB'],
  ['Graduating', '2027'],
  ['Open to', 'Jobs and internships'],
]

export const skills = {
  heading: 'What I work with',
  groups: [
    { name: 'Languages', items: ['Python', 'C#', 'C++', 'Java'] },
    { name: 'Web', items: ['HTML', 'CSS', 'JavaScript', 'JSON'] },
    { name: 'Backend and data', items: ['PHP', 'MySQL', 'SQL Server'] },
    { name: 'Tools', items: ['Git', 'Git Bash', 'VS Code', 'Visual Studio', 'Figma', 'Code::Blocks'] },
  ],
}

// The finished project shown first. Each screen is a picture from src/assets/cafe/,
// taken from the real app; tab is the button that shows it.
export const featured = {
  name: 'Cafe Management System',
  status: 'On GitHub',
  stack: ['PHP', 'MySQL'],
  text: 'A web app for running a cafe. Customers, managers and admins each log in to their own dashboard, and every order updates the stock.',
  points: [
    'Customers order dine-in or takeaway and leave reviews',
    'Managers edit the menu, stock and order status',
    'Admins manage accounts and see the best sellers',
  ],
  screens: [
    { tab: 'Customer', file: 'customer.webp', alt: 'Customer dashboard: the cafe menu with prices and Add to cart buttons' },
    { tab: 'Manager', file: 'manager.webp', alt: 'Manager dashboard: menu items, open orders, revenue and forms to edit each item' },
    { tab: 'Admin', file: 'admin.webp', alt: 'Admin dashboard: user counts, revenue, a form to add a manager and the account list' },
  ],
  note: 'Real screens from the app, with sample data',
  repo: 'https://github.com/RafiMandO/Cafe_Management_System',
  live: '',
}

// status is shown as a label. When a project is finished, set status to 'Finished'
// and fill in repo and live: the buttons appear on their own.
// demo picks the small preview: 'expenses', 'library', 'seats' or '' for none.
export const projects = {
  heading: 'Building next',
  intro: 'Three projects I have planned, not finished ones. Each preview is a small concept with sample data, so you can try the idea before the real one exists.',
  list: [
    {
      name: 'Expense tracker',
      status: 'Building next',
      stack: ['Python'],
      text: 'Write down what you spend, sort it by category and see where the month went.',
      plan: ['Add and remove expenses', 'Totals by category', 'Monthly summary'],
      demo: 'expenses', repo: '', live: '',
    },
    {
      name: 'Library manager',
      status: 'Building next',
      stack: ['C#', 'SQL Server'],
      text: 'A desktop app for a small library: find a book, lend it and know who still has it.',
      plan: ['Search the catalogue', 'Lend and return books', 'Records kept in SQL Server'],
      demo: 'library', repo: '', live: '',
    },
    {
      name: 'Event booking site',
      status: 'Building next',
      stack: ['PHP', 'MySQL'],
      text: 'Pick an event, choose your seats and book them, with no seat sold twice.',
      plan: ['Seat map', 'Booking with a running total', 'Seats and bookings stored in MySQL'],
      demo: 'seats', repo: '', live: '',
    },
  ],
}

export const education = {
  heading: 'Class of 2027',
  rows: [
    ['Degree', 'BSc in Computer Science and Engineering'],
    ['University', 'American International University-Bangladesh (AIUB)'],
    ['Now', '9th semester'],
    ['Graduating', '2027'],
  ],
}

// The gaming result. Add more rows such as ['Tournament', '...'] and they appear on their own.
export const win = {
  heading: 'Second place',
  text: 'I played in a Valorant tournament and finished 2nd. One step left to climb.',
  rows: [
    ['Game', 'Valorant'],
    ['Result', '2nd place'],
  ],
  name: 'Ahsan Al Rafi',
  next: 'Next time',
  post: 'https://www.instagram.com/p/DcY1g8UlIDP/',

  // The aim game on the podium: hit all the shots faster than the limit (in seconds) to win.
  game: {
    shots: 10,
    limit: 8,
    button: 'Play for first place',
    rule: 'Hit 10 targets in under 8 seconds. The clock starts on your first hit.',
    won: 'First place is yours.',
    lost: 'Still 2nd, like me. Beat 8 seconds to take first.',
    you: 'You',
  },
}

// Badges unlock while people explore. The ids are used by the code, the words are free to change.
export const badges = {
  intro: 'Explore the site to unlock all six.',
  doneTitle: 'All six unlocked',
  doneText: 'You have seen everything here. Now come and say hello.',
  list: [
    { id: 'cv', name: 'Did the homework', hint: 'Open the CV', done: 'You opened the CV' },
    { id: 'screens', name: 'Behind the counter', hint: 'Look at all three screens of the cafe app', done: 'You saw all three cafe screens' },
    { id: 'terminal', name: 'Command line', hint: 'Run a command in the terminal', done: 'You ran a command' },
    { id: 'aim', name: 'On the podium', hint: 'Finish the aim game', done: 'You finished the aim game' },
    { id: 'first', name: 'Top step', hint: 'Win the aim game', done: 'You took first place' },
    { id: 'end', name: 'Last line', hint: 'Reach the bottom of the page', done: 'You reached the bottom' },
  ],
}

export const terminal = {
  title: 'Terminal',
  hello: 'Hi. Type help to see what I understand, or press a command below.',
  hire: ['Permission granted.', 'Good choice.'],
  quick: ['help', 'projects', 'skills', 'hire'],
}

export const contact = {
  mailSubject: 'Hello from your portfolio',
  big: 'Hire me',
  text: 'Got a job or an internship in software? My inbox is open.',
}
