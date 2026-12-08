import { readBookingInput } from '@/lib/booking-input';
import { database, deliverOne } from '@/lib/booking-mail';

function dateValid(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
  const b = await readBookingInput(request);
  if (b instanceof Response) return b;
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Manila'}).format(new Date());
  if (!b || !['name','phone','message','checkIn','checkOut','guests','accommodation','id'].every(k => typeof b[k] === 'string') ||
    !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(b.id) ||
    !b.name.trim() || b.name.length > 120 || !/^\+?[\d ()-]{7,30}$/.test(b.phone) || !/^\d{7,15}$/.test(b.phone.replace(/\D/g,'')) ||
    !dateValid(b.checkIn) || !dateValid(b.checkOut) || b.checkIn < today || b.checkOut <= b.checkIn ||
    !/^[1-9]\d{0,3}$/.test(b.guests) || !['Stone House','Parola House','Villa'].includes(b.accommodation) || b.message.length > 2000)
    return new Response('Check your booking details and dates.',{status:422});
  try {
    const result = await (await database('rpc/submit_booking','POST',{
      reference:b.id, guest_name:b.name.trim(), contact:b.phone, arrival:b.checkIn,
      departure:b.checkOut, party_size:Number(b.guests), stay:b.accommodation, note:b.message.trim(),
    })).json();
    if (result === 'limited') return new Response(null,{status:429,headers:{'Retry-After':'600'}});
    if (result === 'conflict') return new Response(null,{status:409});
    if (result !== 'received') return new Response(null,{status:503});
  } catch { return new Response(null,{status:503}); }
  try { await deliverOne(b.id); } catch { console.error('Booking notification awaiting retry'); }
  return Response.json({reference:b.id},{status:201});
}
