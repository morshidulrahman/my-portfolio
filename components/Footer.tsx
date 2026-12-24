import Link from 'next/link';
import { site } from '@/data/site';
import { Btn, Tag } from './Bits';
import Clock from './Clock';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer>
      <section className="cta wrap">
        <Tag>next project</Tag>
        <h2 className="big" data-reveal>Let’s build the<br /><em data-mark="ring">thing.</em></h2>
        <div className="ctarow">
          <p>Tell me what you are making and where it is stuck. Web, mobile, or the server behind both.</p>
          <Btn href="/contact/">Start a project</Btn>
        </div>
      </section>
      <div className="wrap"><div className="foot">
        <div><p className="logo" data-mark="ring"><Logo /></p><p>Full-stack developer in Dhaka, Bangladesh. I build web apps, mobile apps and the APIs behind them.</p></div>
        <div><h3>pages</h3><Link href="/">Index</Link><Link href="/work/">Work</Link><Link href="/about/">About</Link><Link href="/contact/">Contact</Link></div>
        <div><h3>elsewhere</h3><a href={site.github}>GitHub</a><a href={site.linkedin}>LinkedIn</a></div>
        <div><h3>say hello</h3><a href={`mailto:${site.email}`}>{site.email}</a><p className="dot when">{site.city} <Clock /></p></div>
      </div></div>
      <div className="wrap">
        <p className="giant" data-reveal aria-hidden="true">{[...'Morshidul.'].map((l, i) => <span key={i} style={{ transitionDelay: `${i * 45}ms` }}>{l}</span>)}</p>
        <div className="legal"><span>© 2026 {site.name}. Built by hand in {site.city}.</span><a href="#main">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
