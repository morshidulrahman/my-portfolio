import type { Metadata } from 'next';
import { Tag } from '@/components/Bits';
import Clock from '@/components/Clock';
import ContactForm, { Copy } from '@/components/ContactForm';
import { faq, site } from '@/data/site';

export const metadata: Metadata = { title: 'Contact', description: `Write to ${site.name} about a web, mobile or backend project.` };

export default function Contact() {
  return (
    <div className="page wrap contact">
      <div>
        <Tag>new project</Tag>
        <h1 className="big xl">Tell me what<br />you’re <em data-mark="box">building.</em></h1>
        <ContactForm />
      </div>
      <aside>
        <div className="box"><small>Email</small><strong>{site.email}</strong><Copy /></div>
        <div className="box"><small>Phone</small><strong><a href={`tel:${site.phone.replace(/ /g, '')}`}>{site.phone}</a></strong></div>
        <div className="box"><small>Right now</small><strong className="dot">{site.city}, <Clock /></strong><p>{site.note}</p></div>
        {faq.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}<i aria-hidden="true" /></summary><p>{f.a}</p></details>)}
        <p className="social"><a href={site.github}>GitHub ↗</a><a href={site.linkedin}>LinkedIn ↗</a></p>
      </aside>
    </div>
  );
}
