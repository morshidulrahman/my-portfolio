import type { Metadata } from 'next';
import { Tag } from '@/components/Bits';
import WorkGrid from '@/components/WorkGrid';
import { earlier, projects } from '@/data/projects';

export const metadata: Metadata = { title: 'Work', description: 'A commerce platform, AI chat and calling, an ERP, a hiring marketplace, mobile apps and online stores.' };

export default function Work() {
  return (
    <div className="page wrap">
      <Tag>index of work</Tag>
      <h1 className="huge">Work<sup>({projects.length})</sup></h1>
      <p className="lead">Commerce platforms, back offices, <span data-mark="line">mobile apps</span>, AI tools and online stores I helped build. Some pictures show the live site, and the rest are drawn with sample data.</p>
      <WorkGrid />
      <section className="early">
        <h2 className="mid">Earlier work</h2>
        <ul>
          {earlier.map((e) => <li key={e.t} className="fill"><h3>{e.href ? <a href={e.href}>{e.t} ↗</a> : e.t}</h3><p>{e.d}</p><small>{e.s}</small></li>)}
        </ul>
      </section>
    </div>
  );
}
