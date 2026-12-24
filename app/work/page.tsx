import type { Metadata } from 'next';
import { Tag } from '@/components/Bits';
import WorkGrid from '@/components/WorkGrid';
import { earlier, projects } from '@/data/projects';

export const metadata: Metadata = { title: 'Work', description: 'Online stores, an ERP, a hiring marketplace, mobile chat apps and an AI page builder.' };

export default function Work() {
  return (
    <div className="page wrap">
      <Tag>index of work</Tag>
      <h1 className="huge">Work<sup>(0{projects.length})</sup></h1>
      <p className="lead">Online stores, back offices, <span data-mark="line">mobile apps</span> and AI tools I helped build. Pictures are illustrations with sample data, because most of these systems are private.</p>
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
