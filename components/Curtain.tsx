'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, type CSSProperties } from 'react';

const trim = (p: string) => p.replace(/\/+$/, '') || '/';

/** Green page change: a sheet rises, shows where you are going, then lifts off the new page. */
export default function Curtain({ names }: { names: Record<string, string> }) {
  const path = usePathname();
  const router = useRouter();
  const sheet = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLParagraphElement>(null);
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => { arrived.current?.(); }, [path]);

  useEffect(() => {
    const el = sheet.current!;
    const text = word.current!;
    let busy = false;

    const run = async (url: URL) => {
      busy = true;
      try {
        const name = names[trim(url.pathname)] ?? 'Loading';
        text.style.setProperty('--n', String(Math.max(name.length, 5)));
        text.replaceChildren(...[...name].map((c) => {
          const s = document.createElement('span');
          s.textContent = c === ' ' ? '\u00a0' : c;
          return s;
        }));
        router.prefetch(url.pathname);
        el.style.visibility = 'visible';
        const ease = 'cubic-bezier(.76,0,.24,1)';
        [...text.children].forEach((s, i) => s.animate(
          [{ transform: 'translateY(110%)' }, { transform: 'none' }],
          { duration: 600, delay: 260 + i * 28, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' },
        ));
        const rise = el.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 650, easing: ease, fill: 'both' });
        await rise.finished;

        const there = new Promise<boolean>((ok) => {
          const late = setTimeout(() => ok(false), 5000);
          arrived.current = () => { clearTimeout(late); ok(true); };
        });
        router.push(url.pathname + url.search + url.hash);
        const ok = await there;
        arrived.current = null;
        if (!ok) { location.assign(url.href); return; }

        await new Promise((r) => setTimeout(r, 420));
        await el.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 700, easing: ease, fill: 'both' }).finished;
        el.style.visibility = '';
        el.getAnimations().forEach((a) => a.cancel());
      } finally { busy = false; }
    };

    // Runs before React sees the click. Next's Link leaves a prevented click alone.
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.('a');
      if (!a || a.target || a.hasAttribute('download') || a.origin !== location.origin) return;
      if (trim(a.pathname) === trim(location.pathname)) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault();
      if (!busy) run(new URL(a.href));
    };
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, [names, router]);

  return (
    <div className="curtain" ref={sheet} aria-hidden="true">
      <p className="cword" ref={word} style={{ '--n': 5 } as CSSProperties} />
      <small>shipping changes…</small>
    </div>
  );
}
