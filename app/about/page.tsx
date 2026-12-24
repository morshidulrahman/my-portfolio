import type { Metadata } from 'next';
import { Chips, Marquee, Stats, Tag } from '@/components/Bits';
import { career, education, marquee, rules, site, toolbox } from '@/data/site';

export const metadata: Metadata = { title: 'About', description: 'Botany graduate turned full-stack developer, working at SeloraX and RemoteIntegrity from Dhaka.' };

export default function About() {
  return (
    <div className="page">
      <section className="wrap abouth">
        <div>
          <Tag>about</Tag>
          <h1 className="big xl">Studied plants,<br />grew <em data-mark="box">software.</em></h1>
          <p className="lead">I’m {site.name}, a full-stack developer in Dhaka. I finished a botany degree and taught myself to code along the way. Today I build commerce tools at SeloraX, and an ERP, chat apps and a hiring marketplace at RemoteIntegrity.</p>
        </div>
        <img src="/img/about.webp" width={1089} height={1361} alt={`${site.name}, smiling, in a navy blazer and white shirt`} />
      </section>
      <Stats />
      <Marquee items={marquee} />
      <section className="wrap sec">
        <Tag n="01">how i work</Tag>
        <h2 className="big" data-reveal>Four habits<br /><em data-mark="line">I keep.</em></h2>
        <ol className="rows">{rules.map((r, i) => <li key={r.t} className="fill"><small>0{i + 1}</small><h3>{r.t}</h3><div><p>{r.d}</p></div></li>)}</ol>
      </section>
      <section className="wrap sec">
        <Tag n="02">toolbox</Tag>
        <h2 className="big" data-reveal>The whole stack,<br /><em>layer by layer.</em></h2>
        <img className="cover" src="/img/stack.webp" width={1600} height={1200} loading="lazy" alt="Six stacked layers: screens, state and UI, services, data, AI and money, delivery" />
        <dl className="stack">{Object.entries(toolbox).map(([k, v]) => <div key={k} className="fill"><dt>{k}</dt><dd><Chips items={v} /></dd></div>)}</dl>
      </section>
      <section className="wrap sec">
        <Tag n="03">timeline</Tag>
        <h2 className="big" data-reveal>Work and<br /><em>study.</em></h2>
        <ol className="jobs">
          {career.map((c) => <li key={c.when} className="fill"><time>{c.when}</time><div><h3>{c.role}</h3><p>{c.org} · {c.place}</p></div><p>{c.d}</p></li>)}
          {education.map((c) => <li key={c.t} className="fill"><time>{c.when}</time><div><h3>{c.t}</h3></div><p>{c.by}</p></li>)}
        </ol>
      </section>
    </div>
  );
}
