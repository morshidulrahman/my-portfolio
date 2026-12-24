'use client';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { projects } from '@/data/projects';

const kinds = ['All', 'Commerce', 'Platform', 'Mobile', 'AI'] as const;

export default function WorkGrid() {
  const [kind, setKind] = useState<(typeof kinds)[number]>('All');
  const of = (k: string) => projects.filter((p) => k === 'All' || p.kind === k);
  const shown = of(kind);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {kinds.map((k) => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{k} <small>{of(k).length}</small></button>)}
      </div>
      <p className="sr" role="status">{shown.length} projects shown</p>
      <div className="grid">
        {shown.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}/`} className="card" style={{ '--k': p.color } as CSSProperties}>
            <span className="shot"><img src={`/img/${p.slug}.webp`} width={1600} height={1200} alt="" /></span>
            <span className="ct"><b>{String(projects.indexOf(p) + 1).padStart(2, '0')}</b><strong>{p.title}</strong><small>{p.kind} · {p.year}</small></span>
            <span className="cl">{p.line}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
