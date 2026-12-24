export type Project = {
  slug: string; title: string; year: string; kind: 'Commerce' | 'Platform' | 'Mobile' | 'AI';
  line: string; tags: string[]; color: string; org: string; role: string; commits?: string; live?: string;
  about: string; did: { t: string; d: string }[]; stack: Record<string, string[]>;
};

/** Commit counts: own, non-merge commits in the product's repositories, December 2026. */
export const projects: Project[] = [
  {
    slug: 'selorax-storefront', title: 'SeloraX Storefront', year: '2025 — now', kind: 'Commerce', color: '#ef7650',
    line: 'One codebase that runs online shops in more than 30 different themes.',
    tags: ['Next.js', 'Redux Toolkit', 'Tailwind'], org: 'SeloraX', role: 'Full-stack developer', commits: '515', live: 'https://selorax.io',
    about: 'SeloraX gives businesses in Bangladesh an online store. Every shop picks a theme, but they all share the same product, cart and checkout code. I build themes and the buying experience around them.',
    did: [
      { t: 'Themes', d: 'Headers, product pages, category pages and footers for themes such as Xstore, CarryMe, Sirat and Jewelry, plus live previews for the admin.' },
      { t: 'Cart and checkout', d: 'Variant selection inside the cart, combo deals, landing-page checkout and support for older product formats.' },
      { t: 'Selling tools', d: 'Product reviews, a spin-wheel offer, recent-order popups, flash-sale sliders and loyalty points.' },
      { t: 'Two languages', d: 'Order and checkout screens translated through a shared i18n layer.' },
    ],
    stack: { Web: ['Next.js', 'React', 'Tailwind', 'Mantine'], State: ['Redux Toolkit', 'TanStack Query'], Watching: ['Sentry', 'Partytown'] },
  },
  {
    slug: 'remoteintegrity-erp', title: 'RemoteIntegrity ERP', year: '2025 — now', kind: 'Platform', color: '#6bb0ff',
    line: 'CRM, hiring, bookings, training and team chat in one workspace.',
    tags: ['React', 'Express', 'MongoDB'], org: 'RemoteIntegrity', role: 'Full-stack developer', commits: '758',
    about: 'The system a US recruitment company runs on. Sales deals, contacts, job applicants, meetings, courses and internal chat all live in one app, with permissions deciding who sees what. I work on both the React client and the Node API.',
    did: [
      { t: 'Channel', d: 'A Discord-style chat: channels, threads, folders, role colours, stickers, forum tags, slow mode and permission checks.' },
      { t: 'Bookings', d: 'Booking pages with availability, buffers and limits, Google Calendar sync and a bot that records meetings.' },
      { t: 'Academy', d: 'Courses, quizzes, reviews and certificates, with reading time and quiz time tracked for each learner.' },
      { t: 'AI summaries', d: 'Short summaries for meetings, companies, contacts, deals and tasks, using models served through Ollama.' },
    ],
    stack: { Web: ['React', 'Vite', 'Tailwind', 'TipTap', 'dnd-kit'], API: ['Node.js', 'Express', 'Socket.io', 'Zod'], Data: ['MongoDB', 'AWS S3'], AI: ['Ollama', 'Groq'] },
  },
  {
    slug: 'fruum', title: 'Fruum', year: '2025 — now', kind: 'Platform', color: '#6fe0a4',
    line: 'A hiring marketplace with subscriptions, invoices and live chat.',
    tags: ['Next.js', 'Stripe', 'TypeScript'], org: 'RemoteIntegrity', role: 'Full-stack developer', commits: '672', live: 'https://fruum.com',
    about: 'Fruum connects companies with remote talent from Bangladesh. Employers subscribe, post jobs, message applicants and pay invoices. I work across the client, the API, the admin panel and the assessment app.',
    did: [
      { t: 'Subscriptions', d: 'Plans, saved cards, coupons and renewals, with a retry schedule, reminder emails and a downgrade step when a payment fails.' },
      { t: 'Invoices', d: 'Job invoices from hours and rate, PDF export, payment history and earnings for workers.' },
      { t: 'Messaging', d: 'Conversations over Socket.io with typing indicators, reactions, online status and lists that stay smooth when long.' },
      { t: 'Files and support', d: 'Direct browser uploads to S3 through Cognito, a ticket desk and an admin dashboard.' },
    ],
    stack: { Web: ['Next.js', 'React', 'Tailwind', 'TanStack Query'], API: ['Node.js', 'Express', 'TypeScript', 'Socket.io'], Data: ['MongoDB', 'AWS S3', 'Cognito'], Money: ['Stripe', 'Airwallex'] },
  },
  {
    slug: 'ri-channel', title: 'RI Channel', year: '2026', kind: 'Mobile', color: '#f48bbd',
    line: 'Team chat for iOS and Android, on the same server as the web app.',
    tags: ['React Native', 'Expo', 'Socket.io'], org: 'RemoteIntegrity', role: 'Mobile and backend developer', commits: '210',
    about: 'The company chat needed to work from a phone. I built the staff app in React Native, then two smaller versions of it for clients and employees, and extended the channel server they all talk to.',
    did: [
      { t: 'Three apps', d: 'Staff, client and employee apps from one foundation, each with its own login and its own permissions.' },
      { t: 'Chat', d: 'Threads, polls, voice notes, a GIF picker, forwards, search, pinned files and unread counts that stay correct.' },
      { t: 'Calls and notifications', d: 'Ringtones, call recovery, push notifications and jumping straight to the right message.' },
      { t: 'Server', d: 'Moderation, division access, slow mode and file links that renew before they expire.' },
    ],
    stack: { App: ['React Native', 'Expo Router', 'Reanimated', 'FlashList', 'MMKV'], Server: ['Node.js', 'Express', 'Socket.io', 'Firebase Admin'], Data: ['MongoDB', 'AWS S3'] },
  },
  {
    slug: 'selorax-admin', title: 'SeloraX Admin', year: '2025 — now', kind: 'Commerce', color: '#cdf265',
    line: 'The dashboard and API where merchants run their shops.',
    tags: ['Next.js', 'Prisma', 'MySQL'], org: 'SeloraX', role: 'Full-stack developer', commits: '364',
    about: 'Orders, products, stock, customers, couriers and reports for every SeloraX merchant. I build features from the database schema to the finished screen.',
    did: [
      { t: 'Onboarding', d: 'One flow from sign-up to a working store, with theme previews and starter products.' },
      { t: 'Products and stock', d: 'AI-assisted product import, variants, custom fields and inventory levels.' },
      { t: 'Customers', d: 'Segments, order sources, courier success rates and a review manager.' },
      { t: 'Permissions', d: 'System roles, an orders-only mode and grants that can only come from presets.' },
    ],
    stack: { Web: ['Next.js', 'React', 'Mantine', 'TanStack Table'], API: ['Node.js', 'Express', 'BullMQ', 'node-cron'], Data: ['Prisma', 'MySQL', 'Redis'] },
  },
  {
    slug: 'page-builder', title: 'Landing Page Builder', year: '2025 — 2026', kind: 'AI', color: '#b79bff',
    line: 'Drag and drop, or describe the page and let AI draft it.',
    tags: ['Next.js', 'MCP', 'OpenAI'], org: 'SeloraX', role: 'Full-stack developer', commits: '173',
    about: 'A visual editor for sales pages. People drag blocks on a canvas or describe the page they want, and an assistant builds it through MCP tools. The result is published to their store.',
    did: [
      { t: 'Editor', d: 'Canvas, style panel, tablet view, custom CSS classes and a block for raw HTML.' },
      { t: 'Blocks', d: 'Image carousels, step lists, video from YouTube, Vimeo or a link, and button effects.' },
      { t: 'AI', d: 'Work on the OpenAI and Gemini services, the MCP tools and better designs from Bangla prompts.' },
      { t: 'Funnels', d: 'Ready-made sales-page templates with matching visual styles.' },
    ],
    stack: { Web: ['Next.js', 'React', 'TypeScript', 'Tailwind'], AI: ['MCP', 'OpenAI', 'Gemini'], Data: ['Redis', 'AWS S3'] },
  },
  {
    slug: 'xmeet', title: 'Xmeet', year: '2026', kind: 'Mobile', color: '#62d2ee',
    line: 'An Android app that files every sales call under the right customer.',
    tags: ['Kotlin', 'Compose', 'Room'], org: 'SeloraX', role: 'Android developer',
    about: 'Sales teams call customers from their own phones, and the details get lost. Xmeet reads the call log, finds the recording and files both in the store’s XChat inbox. It works offline, in Bangla and English.',
    did: [
      { t: 'Calls to contacts', d: 'Every number becomes a contact, and an unknown caller becomes a new lead.' },
      { t: 'Recordings', d: 'Finds the file made by the phone’s own dialer, attaches it to the call and plays it back.' },
      { t: 'Offline first', d: 'Everything is saved on the phone, and uploads wait for a connection.' },
      { t: 'Setup', d: 'Three short screens that ask for access and check a real test call.' },
    ],
    stack: { App: ['Kotlin', 'Jetpack Compose', 'Room', 'WorkManager'], Connects: ['XChat API'] },
  },
  {
    slug: 'babel-forge', title: 'Babel Forge', year: '2024', kind: 'Platform', color: '#f5c451',
    line: 'The team workspace that won first place out of 45 teams.',
    tags: ['Next.js', 'MongoDB', 'Clerk'], org: 'Programming Hero Endgame', role: 'Full-stack developer, team of six',
    about: 'Our final team project at Programming Hero: one place for projects, tasks, chat and video calls. It moved from the top ten to the top three and then won the competition.',
    did: [
      { t: 'Boards', d: 'Projects and tasks with drag and drop, plus a shared task calendar.' },
      { t: 'Chat', d: 'One-to-one and group conversations built on Stream.' },
      { t: 'Video', d: 'Meeting rooms inside the workspace, so nobody has to switch tools.' },
      { t: 'Accounts', d: 'Sign-in and protected routes with Clerk.' },
    ],
    stack: { Web: ['Next.js', 'React', 'Tailwind'], Services: ['Clerk', 'Stream', 'Stripe'], Data: ['MongoDB', 'Express'] },
  },
];

export const earlier = [
  { t: 'Japan Tour', d: 'Tour bookings, chat and an admin panel', s: 'Next.js, Prisma, PostgreSQL' },
  { t: 'Pouch Care', d: 'Two marketing sites for an SEO agency', s: 'Next.js, Tailwind' },
  { t: 'Rebbit', d: 'Product questions and recommendations', s: 'React, Express, MongoDB', href: 'https://product-7b5e7.web.app' },
  { t: 'Travelo', d: 'Tourist spots people can add and edit', s: 'React, Firebase, MongoDB', href: 'https://travelo-morshidul.netlify.app/' },
];

/** Phone apps. Store links were checked on 24 December 2026; apps without a public listing have none. */
export const apps: { t: string; d: string; s: string; play?: string; ios?: string; href?: string }[] = [
  { t: 'RemoteIntegrity Chat', d: 'Team chat for staff: channels, threads, voice rooms and calls.', s: 'React Native, Expo', href: '/work/ri-channel/', play: 'https://play.google.com/store/apps/details?id=com.remoteintegrity.chat', ios: 'https://apps.apple.com/us/app/remoteintegrity-chat/id6838788240' },
  { t: 'Client Chat', d: 'Lets RemoteIntegrity’s clients message and call their team.', s: 'React Native, Expo', href: '/work/ri-channel/', play: 'https://play.google.com/store/apps/details?id=com.remoteintegrity.client' },
  { t: 'Employee Chat', d: 'The same chat for employees and the clients they work with.', s: 'React Native, Expo', href: '/work/ri-channel/', play: 'https://play.google.com/store/apps/details?id=com.remoteintegrity.employee' },
  { t: 'Xmeet', d: 'Files every sales call under the right customer.', s: 'Kotlin, Compose', href: '/work/xmeet/' },
  { t: 'CarryMe', d: 'The shopping app for the CarryMe store.', s: 'React Native' },
  { t: 'XChat', d: 'One AI inbox for WhatsApp, Messenger and Instagram. I’m a contributor.', s: 'React Native, Expo', play: 'https://play.google.com/store/apps/details?id=com.selorax.xchatapp' },
];
