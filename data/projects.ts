export type Project = {
  slug: string; title: string; year: string; kind: 'Commerce' | 'Platform' | 'Mobile' | 'AI';
  line: string; tags: string[]; color: string; org: string; role: string; commits?: string; live?: string;
  /** The picture shows the real public site. Without it, the picture is an illustration. */
  real?: boolean; heading?: string;
  about: string; did: { t: string; d: string }[]; stack: Record<string, string[]>;
};

/** Shown in this order: SeloraX, RemoteIntegrity, other work, then online stores.
 *  Commit counts: own, non-merge commits in the product's repositories, December 2026. */
export const projects: Project[] = [
  {
    slug: 'selorax-admin', title: 'SeloraX', year: '2025 — now', kind: 'Platform', color: '#cdf265',
    line: 'The commerce platform where merchants run their shops.',
    tags: ['Next.js', 'Prisma', 'MySQL'], org: 'SeloraX', role: 'Full-stack developer', commits: '364', live: 'https://selorax.io', real: true,
    about: 'SeloraX brings AI calls, chat and online selling together for businesses in Bangladesh. My main part is the merchant dashboard and the API behind it: orders, products, stock, customers, couriers and reports for every SeloraX merchant. I build features from the database schema to the finished screen.',
    did: [
      { t: 'Onboarding', d: 'One flow from sign-up to a working store, with theme previews and starter products.' },
      { t: 'Products and stock', d: 'AI-assisted product import, variants, custom fields and inventory levels.' },
      { t: 'Customers', d: 'Segments, order sources, courier success rates and a review manager.' },
      { t: 'Permissions', d: 'System roles, an orders-only mode and grants that can only come from presets.' },
      { t: 'Motion', d: 'An animated avatar stack showing who is online, and an animated onboarding flow, both in Framer Motion.' },
    ],
    stack: { Web: ['Next.js', 'React', 'Mantine', 'TanStack Table', 'Framer Motion'], API: ['Node.js', 'Express', 'BullMQ', 'node-cron'], Data: ['Prisma', 'MySQL', 'Redis'] },
  },
  {
    slug: 'xchat', title: 'XChat', year: '2026', kind: 'AI', color: '#8f9bff',
    line: 'Every customer message in one inbox, with an AI that answers.',
    tags: ['Next.js', 'React Native', 'AI'], org: 'SeloraX', role: 'Contributor', live: 'https://xchat.selorax.io', real: true, heading: 'What it does',
    about: 'XChat puts Messenger, Instagram and WhatsApp in one inbox for online shops. An AI answers customers in Bangla and English, and a person can take over at any time. I contribute to it as part of the SeloraX team, and my Xmeet app sends its calls here.',
    did: [
      { t: 'One inbox', d: 'Messages from Messenger, Instagram and WhatsApp arrive in the same list.' },
      { t: 'AI replies', d: 'Answers come from the shop’s own catalog, in Bangla and English.' },
      { t: 'Human takeover', d: 'The team can step into any chat with one tap.' },
      { t: 'My part', d: 'Connecting XChat workspaces to the company’s internal work system, plus smaller changes on web and mobile.' },
    ],
    stack: { Web: ['Next.js', 'React'], App: ['React Native', 'Expo'], Channels: ['Messenger', 'Instagram', 'WhatsApp'] },
  },
  {
    slug: 'xcall', title: 'XCall', year: '2026', kind: 'AI', color: '#ff9a5c',
    line: 'A call center where AI agents confirm orders in Bangla.',
    tags: ['AI voice', 'Calls', 'Node.js'], org: 'SeloraX', role: 'Contributor', live: 'https://xcall.selorax.io', real: true, heading: 'What it does',
    about: 'XCall lets a shop’s AI agent phone customers to confirm orders and answer questions. The team can also call from the browser, and every call gets a summary. I contribute to it as part of the SeloraX team.',
    did: [
      { t: 'AI callers', d: 'Agents confirm cash-on-delivery orders and follow up, in Bangla and English.' },
      { t: 'Calls from the browser', d: 'The team phones customers without a separate device.' },
      { t: 'Summaries', d: 'Each call ends with a short written summary for the team.' },
      { t: 'My part', d: 'Registering stores and their built-in calling with the company’s internal work system.' },
    ],
    stack: { Product: ['AI voice agents', 'Browser calling'], API: ['Node.js'] },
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
    slug: 'remoteintegrity-erp', title: 'RemoteIntegrity ERP', year: '2025 — now', kind: 'Platform', color: '#6bb0ff',
    line: 'CRM, hiring, bookings, training and team chat in one workspace.',
    tags: ['React', 'Express', 'MongoDB'], org: 'RemoteIntegrity', role: 'Full-stack developer', commits: '758',
    about: 'The system a US recruitment company runs on. Sales deals, contacts, job applicants, meetings, courses and internal chat all live in one app, with permissions deciding who sees what. I work on both the React client and the Node API.',
    did: [
      { t: 'Channel', d: 'A Discord-style chat: channels, threads, folders, role colours, stickers, forum tags, slow mode and permission checks.' },
      { t: 'Bookings', d: 'Booking pages with availability, buffers and limits, Google Calendar sync and a bot that records meetings.' },
      { t: 'Academy', d: 'Courses, quizzes, reviews and certificates, with reading time and quiz time tracked for each learner.' },
      { t: 'AI summaries', d: 'Short summaries for meetings, companies, contacts, deals and tasks, using models served through Ollama.' },
      { t: 'Motion', d: 'Dialogs, menus and side panels in the chat open with a soft spring and stay still for people who ask for less motion.' },
    ],
    stack: { Web: ['React', 'Vite', 'Tailwind', 'Framer Motion', 'TipTap', 'dnd-kit'], API: ['Node.js', 'Express', 'Socket.io', 'Zod'], Data: ['MongoDB', 'AWS S3'], AI: ['Ollama', 'Groq'] },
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
    slug: 'japan-tour', title: 'Japan Tour', year: '2024', kind: 'Platform', color: '#ff6b7d',
    line: 'Private tours in Japan, booked with local guides.',
    tags: ['Next.js', 'Prisma', 'PostgreSQL'], org: 'Client project', role: 'Full-stack developer', live: 'https://japextours.com', real: true,
    about: 'Japan Experiences & Tours Company connects travellers with local guides. People search by place, date, group size and language, then book a private tour. I worked on it as a full-stack developer.',
    did: [
      { t: 'Bookings', d: 'Tour packages, personal schedules and a booking flow with status tracking.' },
      { t: 'Chat', d: 'Real-time messages between travellers and staff.' },
      { t: 'Documents', d: 'Trip documents stored and managed in one place.' },
      { t: 'Admin', d: 'A panel where each role sees only what it needs.' },
    ],
    stack: { Web: ['Next.js', 'TypeScript', 'shadcn/ui'], API: ['Node.js', 'Express', 'Socket.io'], Data: ['PostgreSQL', 'Prisma'] },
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
  {
    slug: 'selorax-storefront', title: 'Store Themes', year: '2025 — now', kind: 'Commerce', color: '#ef7650',
    line: 'One codebase that runs online shops in more than 30 different themes.',
    tags: ['Next.js', 'Redux Toolkit', 'Tailwind'], org: 'SeloraX', role: 'Full-stack developer', commits: '515',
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
    slug: 'nexora', title: 'Nexora', year: '2026', kind: 'Commerce', color: '#e0566f',
    line: 'A gadget and lifestyle shop in Qatar, in English and Arabic.',
    tags: ['Next.js', 'Arabic', 'SeloraX'], org: 'SeloraX', role: 'Full-stack developer', commits: '18', live: 'https://nexora.selx.store', real: true,
    about: 'Nexora sells electronics, home and lifestyle products in Qatar. It has its own theme on the SeloraX storefront, with a full Arabic version. I worked on the theme with the team.',
    did: [
      { t: 'Cart drawer', d: 'The shopping bag, with offers and quantity discounts.' },
      { t: 'Product pages', d: 'Details, gallery, offers, product cards and related products.' },
      { t: 'Arabic', d: 'Translated header, shop and product screens.' },
      { t: 'Home and shop', d: 'Hero, deal of the day, product sliders and the shop listing.' },
    ],
    stack: { Web: ['Next.js', 'React', 'Tailwind'], Platform: ['SeloraX storefront'] },
  },
  {
    slug: 'nextgen-gadget', title: 'NextGen Gadget BD', year: '2026', kind: 'Commerce', color: '#f5b04a',
    line: 'A Bangla gadget shop with cash on delivery across the country.',
    tags: ['Next.js', 'Bangla', 'SeloraX'], org: 'SeloraX', role: 'Full-stack developer', live: 'https://nextgenbd.selx.store', real: true, heading: 'What the shop has',
    about: 'NextGen Gadget BD sells gadgets, audio and home appliances in Bangladesh. The shop runs on the SeloraX storefront, the same product, cart and checkout code I work on.',
    did: [
      { t: 'Browsing', d: 'Menus by category, featured categories and a search bar on every page.' },
      { t: 'Offers', d: 'A banner slider, best deals and discount badges.' },
      { t: 'Orders', d: 'Cash on delivery and an order tracking page.' },
      { t: 'Support', d: 'A chat button that stays with the shopper.' },
    ],
    stack: { Web: ['Next.js', 'React', 'Tailwind'], Platform: ['SeloraX storefront'] },
  },
  {
    slug: 'bismillah-metal', title: 'Bismillah Metal', year: '2026', kind: 'Commerce', color: '#6fb7e8',
    line: 'Metal furniture and kitchen storage, sold online.',
    tags: ['Next.js', 'SeloraX'], org: 'SeloraX', role: 'Full-stack developer', live: 'https://bismillahmetal.com', real: true, heading: 'What the shop has',
    about: 'Bismillah Metal makes racks, shelves and storage for homes and offices. The shop runs on its own domain with the SeloraX storefront, the same product, cart and checkout code I work on.',
    did: [
      { t: 'Collections', d: 'Kitchen storage, office furniture, home organizers and decorative items.' },
      { t: 'Trending products', d: 'Popular items with sale prices and discount badges.' },
      { t: 'Own domain', d: 'The shop’s own address and brand on shared code.' },
      { t: 'Support', d: 'A chat button that stays with the shopper.' },
    ],
    stack: { Web: ['Next.js', 'React', 'Tailwind'], Platform: ['SeloraX storefront'] },
  },
];

export const earlier = [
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
  { t: 'XChat', d: 'One AI inbox for WhatsApp, Messenger and Instagram. I’m a contributor.', s: 'React Native, Expo', href: '/work/xchat/', play: 'https://play.google.com/store/apps/details?id=com.selorax.xchatapp' },
];
