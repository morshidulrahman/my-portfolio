'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/data/site';
import Clock from './Clock';
import Logo from './Logo';
import { crew } from './Cursors';

const links = [['/', 'Index'], ['/work/', 'Work'], ['/about/', 'About'], ['/contact/', 'Contact']];

export default function Nav() {
  const path = usePathname();
  const [on, setOn] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { if (localStorage.getItem('cursors') === 'off') setOn(false); } catch {}
  }, []);
  useEffect(() => { document.documentElement.classList.toggle('solo', !on); }, [on]);
  useEffect(() => setOpen(false), [path]);

  const toggle = () => {
    setOn(!on);
    try { localStorage.setItem('cursors', on ? 'off' : 'on'); } catch {}
  };

  return (
    <header className="nav">
      <Link className="logo" href="/" aria-label={`${site.name}, home`}>
        <Logo />
      </Link>
      <nav aria-label="Main" className={open ? 'open' : ''} id="menu">
        {links.map(([href, label], i) => {
          const here = href === '/' ? path === '/' : path.startsWith(href.slice(0, -1));
          return <Link key={href} href={href} aria-current={here ? 'page' : undefined}><small aria-hidden="true">0{i + 1}</small>{label}</Link>;
        })}
      </nav>
      <p className="clock"><span>{site.city}</span> <Clock /></p>
      <button className="crew" onClick={toggle} aria-pressed={on} aria-label="Moving cursors">
        {crew.slice(0, 4).map((c) => <span key={c.n} style={{ background: c.c }} aria-hidden="true">{c.n[0]}</span>)}
        <em aria-hidden="true">{on ? 'cursors on' : 'cursors off'}</em>
      </button>
      <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu"><i /><i /></button>
    </header>
  );
}
