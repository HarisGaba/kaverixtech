'use client';
import { useState } from 'react';
import { site } from '@/data/site';

// Optional: set NEXT_PUBLIC_WEB3FORMS_KEY in Vercel (free key from web3forms.com)
// so form messages arrive in your inbox. Without it, the form opens the visitor's
// email app with the message filled in.
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm() {
  const [status, setStatus] = useState('idle');

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = Object.fromEntries(f.entries());

    if (!KEY) {
      const body = `Name: ${data.name}\nEmail: ${data.email}\nService: ${data.service}\nBudget: ${data.budget}\n\n${data.details}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('New project enquiry — ' + data.service)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, subject: 'New KaverixTech enquiry', ...data }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus('sent');
        e.target.reset();
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Full name<input name="name" type="text" placeholder="Your name" required /></label>
      <label>Email<input name="email" type="email" placeholder="you@company.com" required /></label>
      <label>Service
        <select name="service">
          <option>Web development</option><option>Shopify / WordPress store</option><option>Mobile app</option><option>ERP / POS</option>
          <option>AI solution</option><option>AI micro drama</option><option>UGC video ads</option>
          <option>UI/UX design</option><option>Other</option>
        </select>
      </label>
      <label>Budget
        <select name="budget">
          <option>Under $2,000</option><option>$2,000 – $10,000</option><option>$10,000+</option><option>Not sure yet</option>
        </select>
      </label>
      <label className="full">Project details<textarea name="details" rows={4} placeholder="What are you building?" required /></label>
      <button type="submit" className="btn btn-pink full" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send my request'}
      </button>
      {status === 'sent' && <p className="full form-note ok">Thanks! We’ll get back to you within one business day.</p>}
      {status === 'error' && <p className="full form-note err">Something went wrong. Please email us at {site.email}.</p>}
    </form>
  );
}
