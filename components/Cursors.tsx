'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** The tools I use, moving around the page like teammates in a design file. */
export const crew = [
  { n: 'React', c: '#62d2ee', says: ['one more render', 'keys are unique'] },
  { n: 'Node', c: '#6fe0a4', says: ['200 OK', 'not blocking'] },
  { n: 'TypeScript', c: '#6bb0ff', says: ['no any here', 'types all pass'] },
  { n: 'Next.js', c: '#f4f1ea', says: ['static, 0 ms', 'route is ready'] },
  { n: 'Socket.io', c: '#f5c451', says: ['connected', 'live on both ends'] },
  { n: 'Expo', c: '#b79bff', says: ['runs on Android too', 'build is up'] },
  { n: 'MongoDB', c: '#ef7650', says: ['index added', 'found in 2 ms'] },
  { n: 'Stripe', c: '#f48bbd', says: ['paid', 'webhook received'] },
];

const NS = 'http://www.w3.org/2000/svg';
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export default function Cursors() {
  const path = usePathname();
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = host.current;
    if (!layer || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctl = new AbortController();
    const dead = () => ctl.signal.aborted;
    const taken = new Set<Element>();
    const marks = document.createElement('div');
    marks.className = 'marks';
    document.body.append(marks);

    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
    const hidden = () => document.hidden || document.documentElement.classList.contains('solo');

    /** A hand-drawn ring, underline or selection box, placed in page coordinates so it scrolls along. */
    const mark = (target: Element, color: string) => {
      const r = target.getBoundingClientRect();
      const kind = target.getAttribute('data-mark');
      const box = document.createElement('div');
      box.className = 'mark';
      // Pinned sections stay put while the page scrolls, so their marks live inside them.
      const home = target.closest('.pin,.stage') ?? marks;
      const o = home.getBoundingClientRect();
      box.style.cssText = `left:${r.left - o.left}px;top:${r.top - o.top}px;width:${r.width}px;height:${r.height}px;--c:${color}`;
      if (kind === 'box') {
        box.classList.add('sel');
        box.innerHTML = '<i></i><i></i><i></i><i></i>';
        const tag = document.createElement('b');
        tag.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
        box.append(tag);
      } else {
        const { width: w, height: h } = r;
        const svg = document.createElementNS(NS, 'svg');
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('pathLength', '1');
        p.setAttribute('d', kind === 'line'
          ? `M-6 ${h + 4}C${w * 0.3} ${h - 1} ${w * 0.7} ${h + 7} ${w + 6} ${h + 1}`
          : `M${w * 0.12} ${h * 0.12}C${w * 0.5} ${-h * 0.22} ${w * 1.12} ${-h * 0.05} ${w * 1.06} ${h * 0.52}C${w} ${h * 1.2} ${w * 0.05} ${h * 1.22} ${-w * 0.05} ${h * 0.55}C${-w * 0.1} ${h * 0.05} ${w * 0.3} ${-h * 0.12} ${w * 0.55} ${-h * 0.08}`);
        svg.append(p);
        box.append(svg);
      }
      home.append(box);
      return box;
    };

    const live = async (i: number) => {
      const me = crew[i];
      const el = document.createElement('div');
      el.className = 'cur';
      el.style.setProperty('--c', me.c);
      el.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 2l18 8-8 3-4 8z"/></svg><b></b><p hidden></p>';
      const name = el.querySelector('b')!;
      const note = el.querySelector('p')!;
      name.textContent = me.n;
      layer.append(el);
      let x = rnd(0.05, 0.9) * innerWidth;
      let y = rnd(0.2, 0.85) * innerHeight;

      const go = async (tx: number, ty: number) => {
        const ms = 500 + Math.hypot(tx - x, ty - y) * rnd(1.4, 2.2);
        const bend = rnd(-0.18, 0.18);
        const mx = (x + tx) / 2 + (ty - y) * bend;
        const my = (y + ty) / 2 - (tx - x) * bend;
        const path2d = `path('M${x} ${y}Q${mx} ${my} ${tx} ${ty}')`;
        el.style.offsetPath = path2d;
        const a = el.animate([{ offsetDistance: '0%' }, { offsetDistance: '100%' }], { duration: ms, easing: 'cubic-bezier(.5,.05,.2,1)', fill: 'forwards' });
        await a.finished.catch(() => {});
        x = tx; y = ty;
      };
      el.style.offsetPath = `path('M${x} ${y}L${x + 1} ${y}')`;
      await wait(i * 350);

      while (!dead()) {
        if (hidden()) { await wait(700); continue; }
        const roll = Math.random();
        const free = [...document.querySelectorAll('[data-mark]')].filter((t) => {
          const r = t.getBoundingClientRect();
          return !taken.has(t) && r.width > 0 && r.top > 70 && r.bottom < innerHeight - 20 && r.left >= 0 && r.right <= innerWidth;
        });
        if (roll < 0.45 && free.length) {
          const t = free[Math.floor(Math.random() * free.length)];
          taken.add(t);
          const r = t.getBoundingClientRect();
          await go(r.left + 6, r.top + 6);
          if (!dead()) {
            const m = mark(t, me.c);
            name.textContent = `${me.n} · ${t.getAttribute('data-mark') === 'box' ? 'selecting' : 'drawing'}`;
            const e = t.getBoundingClientRect();
            await go(Math.min(e.right + 8, innerWidth - 90), e.bottom + 6);
            name.textContent = me.n;
            await wait(2200);
            m.classList.add('bye');
            setTimeout(() => m.remove(), 500);
          }
          taken.delete(t);
        } else {
          await go(rnd(0.03, 0.9) * innerWidth, rnd(0.12, 0.88) * innerHeight);
          if (roll > 0.82 && !dead()) {
            const text = me.says[Math.floor(Math.random() * me.says.length)];
            note.hidden = false;
            for (let k = 1; k <= text.length && !dead(); k++) { note.textContent = text.slice(0, k); await wait(45); }
            await wait(1600);
            note.hidden = true;
          }
        }
        await wait(rnd(500, 2600));
      }
    };

    const many = innerWidth < 700 ? 2 : innerWidth < 1100 ? 5 : crew.length;
    for (let i = 0; i < many; i++) live(i);
    return () => { ctl.abort(); layer.replaceChildren(); marks.remove(); document.querySelectorAll('.mark').forEach((m) => m.remove()); };
  }, [path]);

  return <div className="cursors" ref={host} aria-hidden="true" />;
}
