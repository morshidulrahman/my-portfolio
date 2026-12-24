import Link from 'next/link';
import type { ReactNode } from 'react';
import { stats } from '@/data/site';

export function Tag({ n, children }: { n?: string; children: ReactNode }) {
  return <p className="tag">{n && <b>{n}</b>}<i aria-hidden="true">{'//'}</i> {children}</p>;
}

export function Btn({ href, children, ghost }: { href: string; children: ReactNode; ghost?: boolean }) {
  const out = /^(https?|mailto|tel):/.test(href);
  const inner = <>{children}<span aria-hidden="true">{ghost ? '↗' : '→'}</span></>;
  const cls = `btn${ghost ? ' ghost' : ''}`;
  return out ? <a className={cls} href={href}>{inner}</a> : <Link className={cls} href={href}>{inner}</Link>;
}

export function Chips({ items }: { items: string[] }) {
  return <ul className="chips">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
}

export function Stats() {
  return (
    <dl className="stats wrap">
      {stats.map((s) => (
        <div key={s.label}>
          <dt data-mark="ring">{s.label}</dt>
          <dd><span data-count={s.n}>{s.n.toLocaleString('en-US')}</span>{s.suffix}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee">
      <p className="sr">{items.join(', ')}</p>
      <div aria-hidden="true">{[0, 1, 2, 3].map((k) => <ul key={k}>{items.map((x) => <li key={x}>{x}<i>✳</i></li>)}</ul>)}</div>
    </div>
  );
}
