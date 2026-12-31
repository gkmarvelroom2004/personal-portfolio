export const navLinks = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'journey', label: 'JOURNEY' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'contact', label: 'CONTACT' },
];

export const profile = {
  logo: 'GK.',
  name: 'Girum Kifle',
  nameUpper: 'GIRUM KIFLE',
  role: 'Software Engineering Student',
  roleUpper: 'SOFTWARE ENGINEERING',
  location: 'Jimma, Ethiopia',
  availability: 'Open to internships & collaborations',
  eyebrow: 'WELCOME TO MY PORTFOLIO',
  intro:
    'I am passionate about technology, software development, and building meaningful digital experiences. I enjoy turning creative ideas into practical solutions.',
  portrait: '/portrait.png',
  email: 'girumkifle2004@gmail.com',
  github: 'https://github.com/gkmarvelroom2004/',
  linkedin: 'https://linkedin.com/in/girumkifle',
};

export const about = {
  eyebrow: 'GET TO KNOW ME',
  title: 'About Me',
  paragraphs: [
    "I'm a Software Engineering student at Jimma University with a passion for creating meaningful digital experiences. I enjoy building modern websites, writing clean and efficient code, and continuously improving my technical skills.",
    "I'm driven by challenges and motivated by the endless possibilities of technology. My goal is to develop innovative software solutions that solve real-world problems.",
  ],
  identityHeading: 'CORE IDENTITY',
  tags: [
    'Software Engineering Student',
    'Tech Enthusiast',
    'Problem Solver',
    'Quick Learner',
  ],
  snapshot: {
    heading: 'AT A GLANCE',
    items: [
      { label: 'University', value: 'Jimma University', icon: 'education' },
      { label: 'Degree', value: 'B.Sc. Software Engineering', icon: 'code' },
      { label: 'Location', value: 'Jimma, Ethiopia', icon: 'location' },
      { label: 'Focus', value: 'React & Full-Stack Web', icon: 'spark' },
    ],
    note: 'Always eager to collaborate on practical web apps, student projects, and internships.',
  },
};

export const journey = {
  eyebrow: 'MY BACKGROUND',
  title: 'My Journey',
  subtitle:
    'Every step of my journey is an opportunity to learn, improve, and become a better software engineer.',
  items: [
    {
      date: 'PRESENT',
      title: 'Software Engineering',
      subtitle: 'Jimma University',
      description:
        'Studying software engineering and developing my knowledge in programming, databases, web development, and software design.',
    },
    {
      date: 'LEARNING PHASE',
      title: 'Web Development',
      subtitle: 'Personal Learning & Practice',
      description:
        'Learning HTML, CSS, JavaScript, frontend development, backend technologies, and database management.',
    },
    {
      date: 'CONTINUOUS GROWTH',
      title: 'Building Projects',
      subtitle: 'Practical Experience',
      description:
        'Applying theoretical knowledge to practical projects and developing solutions to real-world problems.',
    },
  ],
};

export const skills = {
  eyebrow: 'WHAT I WORK WITH',
  title: 'My Skills',
  subtitle: 'Technologies and tools I use while learning and developing software.',
  items: [
    {
      number: '01',
      title: 'Frontend Development',
      description: 'Creating responsive and user-friendly interfaces.',
      tags: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      number: '02',
      title: 'Backend Development',
      description: 'Learning server-side programming and application logic.',
      tags: ['Node.js', 'Express.js', 'REST API'],
    },
    {
      number: '03',
      title: 'Programming',
      description: 'Developing problem-solving and programming skills.',
      tags: ['C++', 'Java', 'JavaScript'],
    },
    {
      number: '04',
      title: 'Database Management',
      description: 'Working with data storage and database systems.',
      tags: ['MySQL', 'SQL'],
    },
    {
      number: '05',
      title: 'Development Tools',
      description: 'Tools for coding, collaboration, and development.',
      tags: ['VS Code', 'Git', 'GitHub'],
    },
    {
      number: '06',
      title: 'Other Interests',
      description: 'Exploring emerging technologies and software solutions.',
      tags: ['AI', 'Cybersecurity', 'Problem Solving'],
    },
  ],
};

export const projects = {
  eyebrow: 'WHAT I HAVE BEEN BUILDING',
  title: 'My Projects',
  subtitle:
    'A collection of projects, ideas, and practical applications that represent my learning journey.',
  items: [
    {
      number: 'PROJECT 01',
      title: 'Expense Tracker',
      image: '/expense-tracker.jpg',
      alt: 'My personal Expense Tracker',
      description:
        'A personal expense tracking application designed to simplify expense management, monitor daily spending, and help users maintain better financial control.',
      details:
        'Built to practice real-world DOM state management and persistent client-side data handling. Users can record income and expenses, review totals cleanly, and stay aware of daily spending habits.',
      highlights: [
        'Add, track, and categorize daily expenses quickly',
        'Automatic running balance and spending summaries',
        'Clean, responsive interface designed for everyday use',
      ],
      tags: ['HTML', 'CSS', 'JavaScript'],
      url: 'https://github.com/gkmarvelroom2004/expense-tracker',
      liveUrl: '', // Add your Vercel / GitHub Pages URL when deployed
    },
    {
      number: 'PROJECT 02',
      title: 'Simple Age Calculator',
      image: '/age-calculator.jpg',
      alt: 'Age calculator app',
      description:
        "An interactive age calculator designed to calculate users' ages in years, months, and days using their date of birth.",
      details:
        'Focused on accurate calendar date arithmetic, edge cases around leap years and month lengths, and clear instant feedback with input validation.',
      highlights: [
        'Calculates exact years, months, and days from birth date',
        'Handles calendar edge cases and validates invalid dates',
        'Fast, distraction-free layout on desktop and mobile',
      ],
      tags: ['HTML', 'CSS', 'JavaScript'],
      url: 'https://github.com/gkmarvelroom2004/age-calculator',
      liveUrl: '', // Add your Vercel / GitHub Pages URL when deployed
    },
    {
      number: 'PROJECT 03',
      title: 'Physical Quantity Unit Converter',
      image: '/unit-converter.jpg',
      alt: 'Physical unit converter',
      description:
        'An interactive unit converter designed to simplify conversions between different measurement units with quick and accurate results.',
      details:
        'Created as a handy tool for students and engineers to switch between common physical measurement units effortlessly without manual formula lookup.',
      highlights: [
        'Instant conversions across common physical quantities',
        'Clear unit selectors with readable numeric output',
        'Lightweight, accessible web UI with zero dependencies',
      ],
      tags: ['HTML', 'CSS', 'JavaScript'],
      url: 'https://github.com/gkmarvelroom2004/unit-converter',
      liveUrl: '', // Add your Vercel / GitHub Pages URL when deployed
    },
  ],
};

export const contact = {
  eyebrow: "LET'S CONNECT",
  title: 'Get In Touch',
  subtitle:
    'Have an interesting idea, project, or opportunity? Feel free to reach out. I would be happy to connect and discuss it.',
  formTitle: 'Send Me a Message',
  footer: '© 2026 Girum Kifle. All Rights Reserved.',
};
