'use client';
import { useEffect, useRef } from 'react';

/** The visitor's own pointer, with a label that says what a click will do. */
export default function You() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const el = ref.current!;
    const label = el.querySelector('b')!;
    const root = document.documentElement;
    let at: Element | null = null;
    let x = 0;
    let y = 0;

    const read = () => {
      const t = at;
      const next = t?.closest('.card') ? 'Open case' : t?.closest('a,button,summary,label') ? 'Click' : 'You';
      if (label.textContent !== next) label.textContent = next;
      el.classList.toggle('off', !t || !!t.closest('input:not([type=radio]),textarea'));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      root.classList.add('own');
      x = e.clientX; y = e.clientY;
      el.style.transform = `translate3d(${x}px,${y}px,0)`;
      at = e.target as Element;
      read();
    };
    const scroll = () => { if (root.classList.contains('own')) { at = document.elementFromPoint(x, y); read(); } };
    const leave = () => el.classList.add('off');
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', scroll, { passive: true });
    root.addEventListener('pointerleave', leave);
    return () => {
      removeEventListener('pointermove', move);
      removeEventListener('scroll', scroll);
      root.removeEventListener('pointerleave', leave);
      root.classList.remove('own');
    };
  }, []);

  return (
    <div className="you off" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 2l18 8-8 3-4 8z" /></svg><b>You</b>
    </div>
  );
}
