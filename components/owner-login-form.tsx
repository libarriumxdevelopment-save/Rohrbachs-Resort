'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { signIn } from '@/app/owner/actions';

function Submit() {
  const { pending } = useFormStatus();
  return <button disabled={pending} className="flex w-full items-center justify-between rounded-xl bg-[#123e42] px-5 py-3.5 font-semibold text-white hover:bg-[#195652] disabled:opacity-70">
    {pending ? 'Signing in…' : 'Sign in'}<ArrowRight size={18} aria-hidden/>
  </button>;
}

export default function OwnerLoginForm({notice}:{notice:string}) {
  const [visible, setVisible] = useState(false);
  const field = 'mt-2 w-full rounded-xl border border-[#a6b9b3] bg-white px-4 py-3 text-base text-[#193f40]';
  return <form action={signIn} className="space-y-5">
    {notice && <p role="alert" className="rounded-xl bg-[#fff0dc] p-3 text-[#673c11]">{notice}</p>}
    <label className="block font-semibold" htmlFor="owner-email">Email address
      <input id="owner-email" className={field} required type="email" name="email" autoComplete="username" maxLength={254}/>
    </label>
    <div><label htmlFor="owner-password" className="font-semibold">Password</label>
      <div className="relative"><input id="owner-password" className={field+' pr-16'} required type={visible?'text':'password'} name="password" autoComplete="current-password" maxLength={1024}/>
        <button className="absolute bottom-1 right-1 grid h-11 w-11 place-items-center rounded-lg" type="button" aria-label={visible?'Hide password':'Show password'} onClick={()=>setVisible(!visible)}>
          {visible?<EyeOff size={19}/>:<Eye size={19}/>}
        </button>
      </div>
    </div>
    <Submit/>
    <p className="flex items-center gap-2 text-sm text-slate-600"><LockKeyhole size={15}/> Resort owner access only</p>
  </form>;
}
