'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const all = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];

/** One scroll engine for the whole site. Elements opt in with data attributes. */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers = new Set<number>();

    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count);
      const start = performance.now();
      const tick = (now: number) => {
        const p = clamp((now - start) / 1300);
        el.textContent = Math.round(end * (1 - (1 - p) ** 4)).toLocaleString('en-US');
        if (p < 1) timers.add(requestAnimationFrame(tick));
      };
      tick(start);
    };

    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add('in');
        if (el.dataset.count && !still) count(el);
        seen.unobserve(el);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    all('[data-reveal],[data-count]').forEach((el) => seen.observe(el));

    const hero = document.querySelector<HTMLElement>('[data-hero]');
    const letters = all('[data-hero] .word span');
    const words = document.querySelector<HTMLElement>('[data-words]');
    const wordEls = all('[data-words] span');
    const frame = document.querySelector<HTMLElement>('[data-frame]');
    const rail = document.querySelector<HTMLElement>('[data-rail]');
    const track = document.querySelector<HTMLElement>('[data-track]');
    const steps = document.querySelector<HTMLElement>('[data-steps]');
    const stepEls = all('[data-steps] > li');
    const wide = matchMedia('(min-width: 900px)');

    const size = () => {
      if (!rail || !track) return;
      const pin = wide.matches && !still;
      rail.classList.toggle('pinned', pin);
      rail.style.height = pin ? `${track.scrollWidth - innerWidth + innerHeight}px` : '';
      if (!pin) track.style.transform = '';
    };

    const draw = () => {
      queued = 0;
      const vh = innerHeight;
      if (hero && !still) {
        const p = clamp(scrollY / Math.max(1, hero.offsetHeight - vh));
        hero.style.setProperty('--p', p.toFixed(4));
        const mid = (letters.length - 1) / 2;
        letters.forEach((l, i) => { l.style.transform = `translateX(${((i - mid) * p * 4).toFixed(2)}vw)`; });
      }
      if (words) {
        const r = words.getBoundingClientRect();
        const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3));
        wordEls.forEach((w, i) => { w.style.opacity = String(still ? 1 : clamp(p * wordEls.length * 1.15 - i, 0.13, 1)); });
        if (frame) frame.dataset.frame = p < 0.4 ? '1' : p < 0.75 ? '2' : '3';
      }
      if (rail?.classList.contains('pinned') && track) {
        const span = rail.offsetHeight - vh;
        const p = clamp(-rail.getBoundingClientRect().top / span);
        track.style.transform = `translate3d(${-p * span}px,0,0)`;
        rail.style.setProperty('--p', String(p));
      }
      if (steps) {
        const r = steps.getBoundingClientRect();
        steps.style.setProperty('--p', String(clamp((vh * 0.6 - r.top) / r.height)));
        stepEls.forEach((s) => s.classList.toggle('on', still || s.getBoundingClientRect().top < vh * 0.6));
      }
    };
    let queued = 0;
    const ask = () => { queued ||= requestAnimationFrame(draw); };
    const resize = () => { size(); ask(); };

    // Green rows fill from the edge the pointer came in through, and empty the same way.
    const edge = (e: PointerEvent) => {
      const row = (e.target as Element).closest<HTMLElement>('.fill');
      if (!row || row.contains(e.relatedTarget as Node | null)) return;
      const r = row.getBoundingClientRect();
      row.style.setProperty('--from', e.clientY < r.top + r.height / 2 ? 'top' : 'bottom');
    };
    document.addEventListener('pointerover', edge);
    document.addEventListener('pointerout', edge);

    size();
    draw();
    document.fonts.ready.then(resize);
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', resize);
    return () => {
      seen.disconnect();
      document.removeEventListener('pointerover', edge);
      document.removeEventListener('pointerout', edge);
      cancelAnimationFrame(queued);
      timers.forEach(cancelAnimationFrame);
      removeEventListener('scroll', ask);
      removeEventListener('resize', resize);
    };
  }, [path]);

  return null;
}
