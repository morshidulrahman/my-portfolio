import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { Btn, Chips, Tag } from '@/components/Bits';
import { apps, projects } from '@/data/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.line, openGraph: { images: [`/img/${p.slug}.webp`] } } : {};
}

export default async function Case({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const stores = apps.filter((a) => a.href === `/work/${p.slug}/` && a.play);
  return (
    <article className="page wrap case" style={{ '--k': p.color } as CSSProperties}>
      <Tag>{p.kind.toLowerCase()} · {p.year}</Tag>
      <h1 className="huge fit">{p.title}</h1>
      <p className="lead">{p.line}</p>
      <dl className="facts">
        <div><dt>Made at</dt><dd>{p.org}</dd></div>
        <div><dt>My role</dt><dd>{p.role}</dd></div>
        {p.commits && <div><dt>My commits</dt><dd>{p.commits}</dd></div>}
        {p.live && <div><dt>Live</dt><dd><a href={p.live}>{p.live.replace('https://', '')} ↗</a></dd></div>}
        {stores.map((a) => <div key={a.t}><dt>{a.t}</dt><dd><a href={a.play} aria-label={`${a.t} on Google Play`}>Google Play ↗</a>{a.ios && <> · <a href={a.ios} aria-label={`${a.t} on the App Store`}>App Store ↗</a></>}</dd></div>)}
      </dl>
      <img className="cover" src={`/img/${p.slug}.webp`} width={1600} height={1200} alt={p.real ? `${p.title} home page on a laptop and a phone` : `Illustration of ${p.title} with sample data`} />
      {p.live && <div className="btns visit"><Btn href={p.live}>Visit live site</Btn></div>}
      <p className="about">{p.about}</p>
      <h2 className="mid">{p.heading ?? 'What I worked on'}</h2>
      <div className="did">{p.did.map((d) => <section key={d.t} className="fill" data-reveal><h3>{d.t}</h3><p>{d.d}</p></section>)}</div>
      <h2 className="mid">Built with</h2>
      <dl className="stack">{Object.entries(p.stack).map(([k, v]) => <div key={k} className="fill"><dt>{k}</dt><dd><Chips items={v} /></dd></div>)}</dl>
      <nav className="nextp" aria-label="More projects"><Btn href="/work/" ghost>All work</Btn><Link href={`/work/${next.slug}/`}><small>Next project</small><strong>{next.title} →</strong></Link></nav>
    </article>
  );
}
