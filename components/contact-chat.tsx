'use client';

import { MessagesSquare, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { resortPhone } from '@/lib/guest-dashboard';
import { facebookProfile, whatsappChat } from '@/lib/resort-contact';

export default function ContactChat() {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape);};
  }, [open]);
  return <div ref={wrapper} className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40">
    <button ref={trigger} aria-label={open ? 'Close contact options' : 'Open contact options'} aria-controls="chat-options" aria-expanded={open}
      className="grid h-14 w-14 place-items-center rounded-full border border-white/60 bg-teal text-white shadow-lg" onClick={() => setOpen(!open)}>
      {open ? <X/> : <MessagesSquare/>}
    </button>
    <section id="chat-options" hidden={!open} aria-label="Contact options" className="absolute bottom-full right-0 mb-3 max-h-[70dvh] w-72 max-w-[calc(100vw-2rem)] overflow-auto rounded-2xl border border-stone-200 bg-white p-5 text-ocean shadow-xl">
      <h2 className="text-2xl">Chat with the resort</h2>
      <ul className="my-3 divide-y">
        <li><a className="block py-3 font-semibold hover:underline" href={whatsappChat}>WhatsApp · 0906 746 3910</a></li>
        <li><a className="block py-3 font-semibold hover:underline" href={facebookProfile}>Messenger via Facebook</a></li>
      </ul>
      <a className="block rounded-lg bg-ocean p-2 text-center font-semibold text-white" href={'sms:'+resortPhone}>Send a text message</a>
      <a className="mt-3 block text-center underline" href="#contact" onClick={() => setOpen(false)}>All contact details</a>
    </section>
  </div>;
}
