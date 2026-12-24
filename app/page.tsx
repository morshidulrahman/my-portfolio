import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Btn, Chips, Marquee, Stats, Tag } from '@/components/Bits';
import { apps, projects } from '@/data/projects';
import { career, marquee, milestones, process, services, site } from '@/data/site';

const sentence = 'I’m a full-stack developer who likes the whole job. I model the data, write the API and build the screen people use, on the web and on the phone. Then I stay for';
const ending = 'the bugs, the slow queries, version two.';

export default function Home() {
  return (
    <>
      <section className="hero" data-hero>
        <div className="stage">
          <p className="word" aria-hidden="true">{[...'Morshidul'].map((l, i) => <span key={i}>{l}</span>)}</p>
          <img className="me" src="/img/portrait.webp" width={1089} height={1282} alt={`${site.name}, portrait`} fetchPriority="high" />
          <div className="herol">
            <Tag>full-stack developer · dhaka</Tag>
            <h1>I <span data-mark="ring">model</span> it.<br />I build it.<br /><em>I ship it.</em></h1>
          </div>
          <div className="heror">
            <p>Hi, I’m Morshidul. I take products from the first database table to the app on your phone.</p>
            <div className="btns"><Btn href="/work/">Selected work</Btn><Btn href="/contact/" ghost>Start a project</Btn></div>
          </div>
          <p className="dot heron">{site.note}</p>
        </div>
      </section>

      <Marquee items={marquee} />

      <section className="say wrap" aria-label="In short">
        <Tag n="01">in short</Tag>
        <div className="two">
          <p className="words" data-words>
            {sentence.split(' ').map((w, i) => <span key={i}>{w} </span>)}
            {ending.split(' ').map((w, i) => <span className="lime" key={`e${i}`}>{w} </span>)}
          </p>
          <figure className="frame" data-frame="1" aria-label="One chat message shown as a database record, an API route and a finished screen">
            <figcaption><span># send a message</span><b>01 Schema</b><b>02 API</b><b>03 Screen</b></figcaption>
            <div className="panes">
              <pre>{`model Message {
  id        String   @id
  channelId String
  authorId  String
  body      String
  sentAt    DateTime @default(now())

  channel   Channel  @relation(...)

  @@index([channelId, sentAt])
}`}</pre>
              <pre>{`router.post(
  '/channels/:id/messages',
  auth,
  can('message:send'),
  validate(messageSchema),
  async (req, res) => {
    const msg = await save(req);

    io.to(req.params.id)
      .emit('message:new', msg);

    res.status(201).json(msg);
  }
);`}</pre>
              <div className="chat">
                <h3># releases</h3>
                <p><i style={{ background: '#6bb0ff' }}>R</i><span><b>Rafi</b>Is the new build out?</span></p>
                <p><i style={{ background: '#cdf265' }}>M</i><span><b>Morshidul</b>Out on both stores.</span></p>
                <p><i style={{ background: '#f48bbd' }}>N</i><span><b>Nadia</b>Got it. Threads feel fast now.</span></p>
                <div>Message #releases</div>
              </div>
            </div>
          </figure>
        </div>
      </section>
      <Stats />

      <section className="rail" data-rail>
        <div className="pin">
          <div className="wrap railhead">
            <div><Tag n="02">selected work</Tag><h2 className="big"><span data-mark="box">Work people<br /><em>log in to.</em></span></h2></div>
            <div className="railnote"><p>{projects.length} products from the last three years, most of them built with teams at SeloraX and RemoteIntegrity.</p><i /></div>
          </div>
          <div className="track" data-track>
            {projects.map((p, i) => (
              <Link key={p.slug} href={`/work/${p.slug}/`} className="card" style={{ '--k': p.color } as CSSProperties}>
                <span className="shot"><img src={`/img/${p.slug}.webp`} width={1600} height={1200} alt="" loading={i > 2 ? 'lazy' : undefined} /></span>
                <span className="ct"><b>{String(i + 1).padStart(2, '0')}</b><strong>{p.title}</strong><small>{p.year}</small></span>
                <span className="cl">{p.line}</span>
                <Chips items={p.tags} />
              </Link>
            ))}
            <Link href="/work/" className="allwork">All<br />work<span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="apps wrap">
        <Tag n="03">phone apps</Tag>
        <h2 className="big" data-reveal>Six apps,<br /><em data-mark="line">made for thumbs.</em></h2>
        <img className="cover" src="/img/apps.webp" width={1600} height={1200} loading="lazy" alt="Illustration of five phone apps: staff chat, a client call, a call log, a bag shop and a shared inbox" />
        <ol className="rows">
          {apps.map((a, i) => (
            <li key={a.t} className="fill">
              <small>0{i + 1}</small>
              <h3>{a.href ? <Link href={a.href}>{a.t}</Link> : a.t}</h3>
              <div><p>{a.d}</p><p className="made">{a.s}</p></div>
              <p className="stores">{a.play && <a href={a.play} aria-label={`${a.t} on Google Play`}>Google Play ↗</a>}{a.ios && <a href={a.ios} aria-label={`${a.t} on the App Store`}>App Store ↗</a>}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="proc wrap">
        <div className="stick"><Tag n="04">how it goes</Tag><h2 className="big" data-reveal>From an empty<br />table to <em data-mark="line">production.</em></h2><p>The same person writes the query and the button that triggers it, so nothing gets lost in between.</p></div>
        <ol data-steps>
          {process.map((s, i) => <li key={s.t}><small>0{i + 1}</small><h3>{s.t}</h3><p>{s.d}</p><Chips items={s.tags} /></li>)}
        </ol>
      </section>

      <section className="serv wrap">
        <Tag n="05">what i do</Tag>
        <h2 className="big" data-reveal>Five things,<br /><em data-mark="line">front to back.</em></h2>
        {services.map((s, i) => (
          <details key={s.t} name="services">
            <summary className="fill"><small>0{i + 1}</small><h3>{s.t}</h3><span>{s.s}</span><i aria-hidden="true" /></summary>
            <div><p>{s.d}</p><Chips items={s.tags} /></div>
          </details>
        ))}
      </section>

      <section className="care wrap">
        <Tag n="06">where i’ve been</Tag>
        <h2 className="big" data-reveal>Two years,<br /><em data-mark="line">three teams.</em></h2>
        <ol className="jobs">
          {career.map((c) => <li key={c.when} className="fill" data-reveal><time>{c.when}</time><div><h3>{c.role}</h3><p>{c.org} · {c.place}</p></div><p>{c.d}</p></li>)}
        </ol>
      </section>

      <section className="mile wrap">
        <Tag n="07">milestones</Tag>
        <h2 className="big" data-reveal>Pinned to<br /><em>the file.</em></h2>
        <div className="notes">
          {milestones.map((m) => (
            <article key={m.t} data-reveal style={{ '--k': m.c } as CSSProperties}>
              <header><b>{m.by}</b><time>{m.when}</time></header><h3>{m.t}</h3><p>{m.d}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
