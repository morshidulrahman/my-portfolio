import type { Metadata, Viewport } from 'next';
import { Big_Shoulders, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import Curtain from '@/components/Curtain';
import Cursors from '@/components/Cursors';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import Nav from '@/components/Nav';
import You from '@/components/You';
import { projects } from '@/data/projects';
import { site } from '@/data/site';
import './globals.css';

const display = Big_Shoulders({ subsets: ['latin'], variable: '--f-display', weight: ['700', '800', '900'] });
const body = Hanken_Grotesk({ subsets: ['latin'], variable: '--f-body' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--f-mono' });

const description = 'Full-stack developer in Dhaka, Bangladesh. I build web apps, APIs and mobile apps with React, Next.js, Node.js and React Native.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: full-stack developer in Dhaka`, template: `%s · ${site.name}` },
  description,
  openGraph: { title: site.name, description, type: 'website', images: ['/img/og.webp'] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.svg' },
};
export const viewport: Viewport = { themeColor: '#0c0d0b' };

/** Words shown on the green sheet between pages. */
const names = {
  '/': 'Index', '/work': 'Work', '/about': 'About', '/contact': 'Contact',
  ...Object.fromEntries(projects.map((p) => [`/work/${p.slug}`, p.title])),
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that scripts run, so content is only hidden for reveals when it can be shown again. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Cursors />
        <Motion />
        <Curtain names={names} />
        <You />
      </body>
    </html>
  );
}
