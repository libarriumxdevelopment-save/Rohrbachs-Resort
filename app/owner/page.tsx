import { database } from '@/lib/booking-mail';
import { changeStatus, isOwner, signOut } from './actions';
import { redirect } from 'next/navigation';
import OwnerRefresh from '@/components/owner-refresh';

export const dynamic = 'force-dynamic';
export const metadata = {title:'Owner reservations', robots:{index:false,follow:false}};

const views = {requested:'New requests', confirmed:'Confirmed', declined:'Declined', cancelled:'Cancelled'};
type Status = keyof typeof views;
type Booking = {id:string; name:string; phone:string; guests:number; accommodation:string;
  check_in:string; check_out:string; created_at:string; message:string; status:Status};
const notices: Record<string,string> = {
  credentials:'Check your owner sign-in details.',
  offline:'The service is unavailable. Check the connection and try again.',
  conflict:'This booking has changed. Review its current status.',
  saved:'Booking status updated.',
};
const field = 'block w-full rounded-xl border border-stone-300 bg-white px-3 py-2';
const button = 'rounded-full bg-ocean px-5 py-2 font-semibold text-white';
const surface = 'rounded-3xl border border-stone-200 bg-white p-5 sm:p-7';

function dates(value:string) {
  return new Intl.DateTimeFormat('en-PH', {month:'short',day:'numeric',year:'numeric', timeZone:'Asia/Manila'}).format(new Date(value));
}

export default async function OwnerPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const raw = await searchParams;
  const param = (name:string) => typeof raw[name] === 'string' ? raw[name] as string : '';
  const view: Status = Object.hasOwn(views, param('view') || '') ? param('view') as Status : 'requested';
  const page = Math.max(1, Math.min(100000, Number.parseInt(param('page') || '1',10) || 1));
  const q = (param('q') || '').trim().slice(0,80);
  const params = (status:Status, n=1) => '/owner?' + new URLSearchParams({view:status,page:String(n),q});
  let offline = false;
  let owner = false;
  try { owner = await isOwner(); } catch { offline = true; }
  if (!owner) redirect(offline ? '/owner/login?notice=offline' : '/owner/login');
  let rows:Booking[] = [];
  let more = false;
  if (owner) {
    const query = new URLSearchParams({select:'id,name,phone,guests,accommodation,check_in,check_out,created_at,message,status',
      status:'eq.' + view, order:view === 'confirmed' ? 'check_in.asc,id.asc' : 'created_at.desc,id.asc',
      limit:'21',offset:String((page-1)*20)});
    if (q) {
      if (/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(q)) query.set('id','eq.'+q);
      else query.set('name','ilike.*'+q.replace(/[%_*\\]/g,'\\$&')+'*');
    }
    try {
      const result:Booking[] = await (await database('bookings?'+query,'GET',undefined)).json();
      more = result.length > 20;
      rows = result.slice(0,20);
    } catch { offline = true; }
  }
  const notice = offline ? notices.offline : (Object.hasOwn(notices,param('notice')) ? notices[param('notice')] : '');
  return <main className="min-h-screen bg-cream pb-16 text-[#17363d]">
    <header className="bg-[#0E2F39] text-white"><div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <div className="flex items-center justify-between"><a href="/" className="text-sm">← Rohrbach’s Beach Resort</a>
      {owner && <form action={signOut}><button className="text-sm underline">Sign out</button></form>}</div>
      <h1 className="mt-6 text-4xl sm:text-5xl">{owner ? 'Reservations' : 'Owner sign-in'}</h1>
    </div></header>
    <div className="mx-auto max-w-6xl space-y-5 px-5 pt-7 sm:px-8">
      {notice && <p role="status" className="rounded-xl bg-[#e6efeb] p-3">{notice}</p>}
      <>
        <nav aria-label="Booking status" className="flex flex-wrap gap-2">
          {(Object.keys(views) as Status[]).map(key => <a key={key} href={params(key)} aria-current={key===view?'page':undefined}
            className={'rounded-full border px-4 py-2 text-sm font-semibold '+(key===view?'border-ocean bg-ocean text-white':'border-stone-300 bg-white')}>{views[key]}</a>)}
        </nav>
        <section className={surface}>
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-3xl">{views[view]}</h2><OwnerRefresh/></div>
          <form className="my-5 flex flex-wrap items-end gap-2" method="get">
            <input type="hidden" name="view" value={view}/><label className="min-w-0 flex-1 text-sm">Guest name or booking reference
            <input name="q" maxLength={80} defaultValue={q} className={field}/></label><button className={button}>Search</button>
            {q && <a href={'/owner?view='+view} className="p-2 underline">Clear</a>}
          </form>
          {!offline && !rows.length && <p className="rounded-xl bg-stone-50 p-5">{q ? 'No matching reservations in this view.' : 'No reservations in this view.'}</p>}
          {rows.map(b => <details key={b.id} className="border-t border-stone-200 py-4">
            <summary className="cursor-pointer"><strong>{b.name}</strong> · {b.accommodation} · {b.guests} {b.guests===1?'guest':'guests'}
              <span className="mt-1 block pl-4 text-sm text-slate-600">{dates(b.check_in)} – {dates(b.check_out)}</span></summary>
            <div className="mt-4 space-y-2 rounded-xl bg-stone-50 p-4 text-sm">
              <p className="break-all">Booking reference · {b.id}</p><p>Received · {dates(b.created_at)}</p>
              <p>Guest contact · <a className="underline" href={'tel:'+b.phone}>{b.phone}</a> · <a className="underline" href={'sms:'+b.phone}>Text guest</a></p>
              {b.message && <p className="whitespace-pre-wrap break-words">Guest note · {b.message}</p>}
              {(view==='requested' || view==='confirmed') && <form action={changeStatus} className="flex flex-wrap items-end gap-2 pt-2">
                <input type="hidden" name="id" value={b.id}/><input type="hidden" name="previous" value={b.status}/>
                <label>Booking decision<select required name="next" defaultValue="" className={field}><option value="" disabled>Select decision</option>
                {view==='requested'? <><option value="confirmed">Confirm booking</option><option value="declined">Decline request</option></>:<option value="cancelled">Cancel booking</option>}</select></label>
                <button className={button}>Save decision</button>
              </form>}
            </div>
          </details>)}
          {(page>1 || more) && <nav aria-label="Booking pages" className="mt-4 flex gap-4">
            {page>1 && <a className="underline" href={params(view,page-1)}>Previous</a>}<span>Page {page}</span>
            {more && <a className="underline" href={params(view,page+1)}>Next</a>}</nav>}
        </section>
      </>
    </div>
  </main>;
}
