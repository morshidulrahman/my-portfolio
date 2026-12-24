/** All personal details live here. Edit this file to update the site. */
export const site = {
  name: 'Morshidul Rahman',
  first: 'Morshidul',
  role: 'Full-stack developer',
  city: 'Dhaka',
  country: 'Bangladesh',
  email: 'morshidulrahman4167@gmail.com',
  phone: '+880 1580 381362',
  github: 'https://github.com/morshidulrahman',
  linkedin: 'https://www.linkedin.com/in/morshidulrahman/',
  /** Used for link previews. */
  url: 'https://morshidulrahman.vercel.app',
  note: 'Based in Dhaka, working worldwide',
};

/** Counted from git history on 24 December 2026: own commits only, merges left out. */
export const stats = [
  { n: 2800, suffix: '+', label: 'commits of my own' },
  { n: 30, suffix: '', label: 'product repositories' },
  { n: 3, suffix: '', label: 'apps live on Google Play' },
  { n: 2, suffix: ' yrs', label: 'building in teams' },
];

export const marquee = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'React Native', 'MongoDB', 'PostgreSQL', 'Socket.io', 'Stripe', 'GSAP', 'Framer Motion', 'AI tooling',
];

export const process = [
  { t: 'Start with the data', d: 'What gets stored, who can see it and what changes live. The schema comes first, because every screen depends on it.', tags: ['Prisma', 'Mongoose', 'Zod'] },
  { t: 'Build the API', d: 'Small modules with checked input and clear permissions, so the web app and the phone app can share them.', tags: ['Express', 'JWT', 'Socket.io'] },
  { t: 'Make the screen feel quick', d: 'Cached queries, long lists that scroll smoothly, and proper loading and error states on every page.', tags: ['Next.js', 'TanStack Query', 'Tailwind'] },
  { t: 'Ship, then stay', d: 'Release it, watch it, fix what real people run into. Most of my commits come after the first version.', tags: ['Docker', 'AWS S3', 'CI'] },
];

export const services = [
  { t: 'Web applications', s: 'React and Next.js, from storefront to back office.', d: 'Dashboards, marketplaces, online stores and internal tools. Server rendering where search matters, and a fast client where people work all day.', tags: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Redux Toolkit', 'TanStack Query'] },
  { t: 'APIs & databases', s: 'Node services that hold up in production.', d: 'REST APIs in Express, relational and document databases, background jobs, role permissions and file storage.', tags: ['Node.js', 'Express', 'Prisma', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis'] },
  { t: 'Animation & motion', s: 'Movement that helps people follow the page.', d: 'Page transitions, scroll effects, smooth scrolling, hover states, animated menus and dialogs. It stays quick on phones and switches off for people who ask for less motion.', tags: ['GSAP', 'Framer Motion', 'Lenis', 'Three.js', 'Reanimated', 'CSS'] },
  { t: 'Mobile apps', s: 'One codebase for iOS and Android.', d: 'React Native with Expo: push notifications, offline storage, uploads and store releases. Kotlin when the job needs native Android.', tags: ['React Native', 'Expo', 'Reanimated', 'Kotlin'] },
  { t: 'Real-time & chat', s: 'Messages, presence and live updates.', d: 'Channels, threads, direct messages, typing indicators, calls and notifications over Socket.io, on web and phone.', tags: ['Socket.io', 'WebRTC', 'Push', 'TipTap'] },
  { t: 'Payments & AI features', s: 'Subscriptions, invoices and useful AI.', d: 'Stripe checkout, renewals and invoices. AI summaries, page generation and MCP tools that sit inside the product.', tags: ['Stripe', 'OpenAI', 'Gemini', 'Ollama', 'MCP'] },
];

export const career = [
  { when: 'Sep 2025 — now', role: 'Full Stack Developer', org: 'SeloraX', place: 'Dhaka, on-site', d: 'Storefront themes, the merchant dashboard, the commerce API and an AI landing-page builder.' },
  { when: 'Jun 2025 — now', role: 'Full-stack Developer', org: 'RemoteIntegrity', place: 'Florida, remote', d: 'The company ERP, its Discord-style chat on web and phone, and the Fruum hiring marketplace.' },
  { when: 'Mar — Jun 2025', role: 'Full-stack Developer', org: 'Notionhive', place: 'Uttara, Dhaka', d: 'Client web apps in Next.js, Redux and TypeScript, in an agile team.' },
  { when: 'Dec 2024 — Feb 2025', role: 'Full-stack Intern', org: 'Notionhive', place: 'Uttara, Dhaka', d: 'First production work, which turned into a full-time role after three months.' },
];

export const milestones = [
  { when: '2024', t: '1st of 45 teams', by: 'Programming Hero Endgame', d: 'Our six-person team won the final with Babel Forge, a collaboration platform for tasks, chat and video calls.', c: '#f5c451' },
  { when: 'May 2025', t: 'Next Level Web Development', by: 'Programming Hero', d: 'TypeScript, Prisma, PostgreSQL, Docker and backend design, taken alongside a full-time job.', c: '#6bb0ff' },
  { when: 'Feb 2023', t: 'Think in a Redux way', by: 'Learn with Sumit', d: 'Redux Toolkit and RTK Query. Finished with an excellence certificate and a job recommendation letter.', c: '#6fe0a4' },
];

export const rules = [
  { t: 'Read before writing', d: 'Most of my work is in large codebases with other people in them. I learn how it works before I change it.' },
  { t: 'Never trust the browser', d: 'Prices, permissions and limits are checked on the server, every time.' },
  { t: 'Phones are the default', d: 'Many of the people I build for only own a phone, often on slow data. It gets tested there.' },
  { t: 'Finish the boring part', d: 'Empty states, retries, expired links, wrong time zones. That is where products feel good or bad.' },
];

export const education = [
  { when: '2020 — 2024', t: 'BSc (Honours), Botany', by: 'Government Titumir College, Dhaka' },
  { when: '2017 — 2019', t: 'HSC, Science', by: 'Ananda Mohan College, Mymensingh' },
  { when: 'Jan 2024', t: 'Complete Web Development Course', by: 'Programming Hero' },
];

export const toolbox: Record<string, string[]> = {
  Frontend: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Redux Toolkit', 'TanStack Query', 'Mantine', 'TipTap'],
  Animation: ['GSAP', 'Framer Motion', 'Lenis', 'Three.js', 'Reanimated', 'CSS animation'],
  Backend: ['Node.js', 'Express', 'Socket.io', 'JWT', 'Zod', 'BullMQ', 'Nodemailer', 'REST APIs'],
  Data: ['MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL', 'Prisma', 'Redis', 'Firebase'],
  Mobile: ['React Native', 'Expo', 'FlashList', 'Kotlin', 'Jetpack Compose'],
  'AI & payments': ['OpenAI API', 'Gemini', 'Ollama', 'MCP', 'Stripe', 'Airwallex'],
  Delivery: ['Docker', 'AWS S3', 'Cognito', 'Git', 'GitHub', 'Vercel', 'Netlify'],
};

export const faq = [
  { q: 'What kind of work do you take?', a: 'Full-stack web apps, React Native apps, dashboards, online stores, real-time chat and payment flows. I can also join an existing codebase.' },
  { q: 'Do you work with an existing team?', a: 'Yes, that is what I do every day. I work in shared repositories with designers, backend developers and product people, on-site and remote.' },
  { q: 'What do you need from me to start?', a: 'A few lines about the product, who uses it and what is not working yet. Access to the code or designs helps if they exist.' },
];
