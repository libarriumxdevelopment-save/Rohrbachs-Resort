'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CalendarDays, MapPin, Phone, ArrowLeft, MessageSquareText } from 'lucide-react';
import { directions, resortPhone, readReceipts, type StayReceipt } from '@/lib/guest-dashboard';

export default function Dashboard() {
  const [name, setName] = useState('');
  const [draft, setDraft] = useState('');
  const [editing, setEditing] = useState(false);
  const [receipts, setReceipts] = useState<StayReceipt[]>([]);
  function reload() {
    setReceipts(readReceipts());
    try {
      const saved = sessionStorage.getItem('rohrbach.nickname') || '';
      setName(saved);
      setDraft(saved);
    } catch { /* Personalization remains available for this visit. */ }
  }
  useEffect(() => {
    reload();
    window.addEventListener('pageshow', reload);
    return () => window.removeEventListener('pageshow', reload);
  }, []);
  return <main className="min-h-screen bg-cream pb-16">
    <header className="bg-[#0E2F39] text-white"><div className="mx-auto max-w-5xl px-6 py-12">
      <Link href="/" className="inline-flex items-center gap-2"><ArrowLeft size={16}/> Rohrbach’s Beach Resort</Link>
      <h1 className="mt-8 text-4xl sm:text-5xl">{name ? 'Welcome, ' + name : 'Your guest dashboard'}</h1>
      {editing ? <form className="mt-5 flex flex-wrap items-end gap-3" onSubmit={event => {
        event.preventDefault();
        const value = draft.trim();
        setName(value);
        try { sessionStorage.setItem('rohrbach.nickname', value); } catch {}
        setEditing(false);
      }}>
        <label>Preferred name<input autoFocus maxLength={50} value={draft} onChange={event => setDraft(event.target.value)} className="mt-1 block rounded-lg px-3 py-2 text-ocean"/></label>
        <button className="rounded-lg bg-gold px-4 py-2 text-[#17363d]">Save</button>
        <button type="button" onClick={() => setEditing(false)}>Cancel</button>
      </form> : <button className="mt-4 underline underline-offset-4" onClick={() => {setDraft(name); setEditing(true);}}>{name ? 'Edit preferred name' : 'Add your preferred name'}</button>}
    </div></header>
    <div className="mx-auto grid max-w-5xl items-start gap-6 px-5 pt-8 md:grid-cols-[3fr_2fr]">
      <section className="rounded-3xl border border-stone-200 bg-white p-6">
        <CalendarDays className="text-teal"/><h2 className="mt-3 text-3xl">Booking requests</h2>
        <p className="mt-2 text-slate-600">Receipts stay in this browser tab. The resort will contact you to confirm availability.</p>
        {receipts.length ? <ul className="mt-4 divide-y">{receipts.map(r => <li key={r.reference} className="py-4">
          <h3 className="text-xl">{r.accommodation}</h3><p>{r.checkIn} to {r.checkOut} · {r.guests} {r.guests === '1' ? 'guest' : 'guests'}</p>
          <p className="break-all text-sm text-slate-600">Reference {r.reference}</p>
        </li>)}</ul> : <p className="my-5 text-slate-600">No booking requests in this tab yet.</p>}
        <a href="/book" className="mt-3 inline-block rounded-full bg-ocean px-5 py-2.5 font-semibold text-white">Request a stay</a>
      </section>
      <section className="rounded-3xl bg-[#EAF4F1] p-6"><h2 className="text-3xl">Contact the resort</h2>
        <p className="mt-2 text-slate-700">For booking updates, have your reference ready. Call between 9 AM and 5 PM, Philippine time.</p>
        <div className="mt-5 grid gap-4 font-semibold text-ocean">
          <a href={'tel:'+resortPhone} className="flex items-center gap-2"><Phone size={18}/>0997 196 6647</a>
          <a href={'sms:'+resortPhone} className="flex items-center gap-2"><MessageSquareText size={18}/>Text reservations</a>
          <a href={directions} target="_blank" rel="noreferrer" className="flex items-center gap-2"><MapPin size={18}/>Get directions</a>
          <Link href="/terms-of-service" className="underline">Booking and refund terms</Link>
        </div>
      </section>
    </div>
  </main>;
}
