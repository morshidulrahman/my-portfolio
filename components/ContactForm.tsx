'use client';
import { useState, type FormEvent } from 'react';
import { site } from '@/data/site';

const needs = ['Web app', 'API & database', 'Mobile app', 'Real-time chat', 'Payments', 'AI feature'];

/** No server: the form writes an email in the visitor's own mail app. */
export default function ContactForm() {
  const [opened, setOpened] = useState(false);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const need = f.getAll('need').join(', ');
    const body = `${f.get('about')}\n\n${need ? `Needs: ${need}\n` : ''}From: ${f.get('name')} (${f.get('email')})`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project: ${f.get('name')}`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };
  return (
    <form onSubmit={send}>
      <label>Your name<input id="name" name="name" autoComplete="name" required /></label>
      <label>Email<input id="email" name="email" type="email" autoComplete="email" required /></label>
      <fieldset><legend>What do you need?</legend>{needs.map((n) => <label key={n}><input type="checkbox" name="need" value={n} /><span>{n}</span></label>)}</fieldset>
      <label className="full">About the project<textarea id="about" name="about" rows={4} required placeholder="What it is, who uses it, and what isn’t working yet." /></label>
      <button className="btn" type="submit">Write the email<span aria-hidden="true">→</span></button>
      <p role="status">{opened ? `Your email app should be open. If not, write to ${site.email}.` : 'Opens your email app with the message filled in.'}</p>
    </form>
  );
}

export function Copy() {
  const [label, setLabel] = useState('Copy address');
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.email); setLabel('Copied'); } catch { setLabel('Select it above'); }
    setTimeout(() => setLabel('Copy address'), 2000);
  };
  return <button className="copy" onClick={copy} data-mark="ring">{label}</button>;
}
