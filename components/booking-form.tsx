'use client';
import { ChangeEvent, FormEvent, useState, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { saveReceipt, resortPhone as phoneNumber } from '@/lib/guest-dashboard';

export default function BookingForm({stay='Stone House'}:{stay?:string}) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    accommodation: stay,
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formStatus, setFormStatus] = useState('');

  const [sending, setSending] = useState(false);
  const requestId = useRef('');

  const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    requestId.current = '';
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setFormStatus('');
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (!formData.name.trim()) nextErrors.name = 'Guest name is required.';
    const normalizedPhone = formData.phone.replace(/[^\d+]/g, '');
    if (!formData.phone.trim()) nextErrors.phone = 'Contact number is required.';
    else if (!/^\+?\d{7,15}$/.test(normalizedPhone)) nextErrors.phone = 'Enter a valid contact number.';
    if (!formData.checkIn) nextErrors.checkIn = 'Check-in date is required.';
    if (!formData.checkOut) nextErrors.checkOut = 'Check-out date is required.';
    if (!formData.guests.trim()) nextErrors.guests = 'Number of guests is required.';
    else if (!Number.isInteger(Number(formData.guests)) || Number(formData.guests) < 1) {
      nextErrors.guests = 'Enter at least one guest.';
    }
    if (!formData.accommodation.trim()) nextErrors.accommodation = 'Preferred accommodation is required.';

    const today = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Manila'}).format(new Date());
    if (formData.checkIn && formData.checkIn < today) {
      nextErrors.checkIn = 'Check-in cannot be in the past.';
    }

    if (formData.checkIn && formData.checkOut && formData.checkIn >= formData.checkOut) {
      nextErrors.checkOut = 'Check-out must be after check-in.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (sending) return;
    setSending(true);
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await fetch('/api/bookings', {method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({...formData, id:requestId.current})});
      if (response.status === 429) {
        setFormStatus('Several requests already use this number. Try again in ten minutes or call reservations.');
        return;
      }
      if (response.status === 409) {
        requestId.current = '';
        setFormStatus('This reference already belongs to another request. Submit again for a new reference.');
        return;
      }
      if (response.status === 422) {
        setFormStatus('Please check your dates, phone number and guest count.');
        return;
      }
      if (!response.ok) throw new Error('Booking service unavailable');
      const {reference} = await response.json();
      saveReceipt({reference, accommodation: formData.accommodation, checkIn: formData.checkIn, checkOut: formData.checkOut, guests: formData.guests});
      setFormStatus('Request received. Your reference is ' + reference + '. The resort will contact you to confirm availability.');
    } catch {
      setFormStatus('We could not verify receipt. Retry with the same details or call the resort.');
    } finally {
      setSending(false);
    }
  };

  return <form className="mt-6 grid gap-5" noValidate onSubmit={handleSubmit}>
    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">Guest name</label>
        <input maxLength={120} id="name" name="name" type="text" autoComplete="name" required value={formData.name} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
        {errors.name && <p id="name-error" className="mt-1 text-sm text-red-500" role="alert">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">Contact number</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required value={formData.phone} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
        {errors.phone && <p id="phone-error" className="mt-1 text-sm text-red-500" role="alert">{errors.phone}</p>}
      </div>
    </div>

    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="checkIn" className="mb-2 block text-sm font-medium text-slate-700">Check-in date</label>
        <input id="checkIn" name="checkIn" type="date" required value={formData.checkIn} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.checkIn)} aria-describedby={errors.checkIn ? 'check-in-error' : undefined} />
        {errors.checkIn && <p id="check-in-error" className="mt-1 text-sm text-red-500" role="alert">{errors.checkIn}</p>}
      </div>

      <div>
        <label htmlFor="checkOut" className="mb-2 block text-sm font-medium text-slate-700">Check-out date</label>
        <input id="checkOut" name="checkOut" type="date" min={formData.checkIn || undefined} required value={formData.checkOut} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.checkOut)} aria-describedby={errors.checkOut ? 'check-out-error' : undefined} />
        {errors.checkOut && <p id="check-out-error" className="mt-1 text-sm text-red-500" role="alert">{errors.checkOut}</p>}
      </div>
    </div>

    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="guests" className="mb-2 block text-sm font-medium text-slate-700">Number of guests</label>
        <input max={9999} id="guests" name="guests" type="number" min="1" step="1" required value={formData.guests} onChange={handleInputChange} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" aria-invalid={Boolean(errors.guests)} aria-describedby={errors.guests ? 'guests-error' : undefined} />
        {errors.guests && <p id="guests-error" className="mt-1 text-sm text-red-500" role="alert">{errors.guests}</p>}
      </div>

      <div>
        <label htmlFor="accommodation" className="mb-2 block text-sm font-medium text-slate-700">Preferred accommodation</label>
        <div className="relative">
          <select id="accommodation" name="accommodation" required value={formData.accommodation} onChange={handleInputChange} className="w-full appearance-none rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 pr-10 outline-none focus:border-ocean" aria-invalid={Boolean(errors.accommodation)} aria-describedby={errors.accommodation ? 'accommodation-error' : undefined}>
            <option>Stone House</option>
            <option>Parola House</option>
            <option>Villa</option>
          </select>
          <ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" />
        </div>
        {errors.accommodation && <p id="accommodation-error" className="mt-1 text-sm text-red-500" role="alert">{errors.accommodation}</p>}
      </div>
    </div>

    <div>
      <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">Additional message</label>
      <textarea maxLength={2000} id="message" name="message" value={formData.message} onChange={handleInputChange} rows={4} className="w-full rounded-xl border border-[#D8DDE0] bg-white px-4 py-3 outline-none focus:border-ocean" />
    </div>

    <button disabled={sending} type="submit" className="inline-flex items-center justify-center rounded-full bg-ocean px-6 py-3 font-semibold text-white transition hover:bg-[#123d4d]">
      {sending ? 'Submitting...' : 'Request booking'}
    </button>
    <p aria-live="polite" className="min-h-6 text-sm font-medium text-teal">{formStatus} {formStatus.startsWith('Request received') && <a href="/dashboard" className="underline">View your dashboard</a>}</p>
    <p className="text-sm leading-6 text-slate-600">
      For help with your booking, call{' '}
      <a href={`tel:${phoneNumber}`} className="font-semibold text-teal underline underline-offset-2">
        0997 196 6647
      </a>{' '}
      between 9:00 AM and 5:00 PM.
    </p>
  </form>;
}
