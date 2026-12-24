// Everything written on the site lives in this file.
// Edit the text here, save, commit and push: the site rebuilds itself.

export const me = {
  name: 'Ahsan Al Rafi',
  title: 'CSE undergrad who builds software',
  location: 'Dhaka, Bangladesh',
  goal: 'Looking for a job or an internship',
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

// Words in [brackets] become small stickers. The names are listed in src/stickers/art.jsx
export const about =
  "I'm a CSE student [cap] at AIUB in Dhaka. [rickshaw] I write Python [python] and C# [csharp] first, then C++, Java [java] and PHP, with SQL databases [sqlserver] behind them. This semester break I plan to build three projects: an expense tracker, [coin] a library manager [book] and an event booking site. [ticket]"

export const skills = {
  heading: 'What I work with',
  hint: 'Hover the stickers. Drag them around too.',
  hintTouch: 'Tap a sticker.',
  // One sticker each on the laptop, left to right.
  wall: [
    ['python', 'Python'], ['html', 'HTML'], ['mysql', 'MySQL'], ['csharp', 'C#'], ['figma', 'Figma'], ['git', 'Git'],
    ['js', 'JavaScript'], ['java', 'Java'], ['vscode', 'VS Code'], ['json', 'JSON'], ['cpp', 'C++'], ['sqlserver', 'SQL Server'],
    ['gitbash', 'Git Bash'], ['css', 'CSS'], ['php', 'PHP'], ['blocks', 'Code::Blocks'], ['vstudio', 'Visual Studio'], ['pad', 'Gaming'],
  ],
  groups: [
    { name: 'Languages', items: ['Python', 'C#', 'C++', 'Java'] },
    { name: 'Web', items: ['HTML', 'CSS', 'JavaScript', 'JSON'] },
    { name: 'Backend and data', items: ['PHP', 'MySQL', 'SQL Server'] },
    { name: 'Tools', items: ['Git', 'Git Bash', 'VS Code', 'Visual Studio', 'Figma', 'Code::Blocks'] },
  ],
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
      demo: 'expenses', sticker: 'coin', repo: '', live: '',
    },
    {
      name: 'Library manager',
      status: 'Building next',
      stack: ['C#', 'SQL Server'],
      text: 'A desktop app for a small library: find a book, lend it and know who still has it.',
      plan: ['Search the catalogue', 'Lend and return books', 'Records kept in SQL Server'],
      demo: 'library', sticker: 'book', repo: '', live: '',
    },
    {
      name: 'Event booking site',
      status: 'Building next',
      stack: ['PHP', 'MySQL'],
      text: 'Pick an event, choose your seats and book them, with no seat sold twice.',
      plan: ['Seat map', 'Booking with a running total', 'Seats and bookings stored in MySQL'],
      demo: 'seats', sticker: 'ticket', repo: '', live: '',
    },
  ],
}

export const education = {
  heading: 'Class of 2027',
  text: 'Computer Science and Engineering at American International University-Bangladesh. I am in my 9th semester.',
  card: { school: 'AIUB', field: 'Computer Science and Engineering', rows: [['Now', '9th semester'], ['Graduating', '2027'], ['Based in', 'Dhaka']] },
}

export const contact = {
  mailSubject: 'Hello from your portfolio',
  big: 'Hire me',
  text: 'I am looking for a job or an internship in software development. Email is the best way to reach me.',
}
