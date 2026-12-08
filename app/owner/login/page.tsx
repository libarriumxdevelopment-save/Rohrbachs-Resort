import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Waves } from 'lucide-react';
import { redirect } from 'next/navigation';
import OwnerLoginForm from '@/components/owner-login-form';
import { isOwner } from '../actions';

export const metadata = {title:'Owner sign-in',robots:{index:false,follow:false}};

export default async function Login({searchParams}:{searchParams:Promise<{notice?:string}>}) {
  const {notice} = await searchParams;
  let message = notice === 'offline' ? 'Sign-in is temporarily unavailable. Please try again.' :
    notice === 'credentials' ? 'Check your email and password and try again.' : '';
  let signedIn = false;
  try { signedIn = await isOwner(); } catch { message = 'Sign-in is temporarily unavailable. Please try again.'; }
  if (signedIn) redirect('/owner');
  return <main className="min-h-dvh bg-[#f9f8f2] text-[#193f40] lg:grid lg:grid-cols-[1.05fr_1fr]">
    <section className="relative isolate flex min-h-52 flex-col justify-between overflow-hidden bg-[#194b49] px-7 py-7 text-white sm:px-12 lg:min-h-dvh lg:p-12">
      <Image src="/images/resort/drone_view3.webp" alt="" fill priority sizes="(min-width:1024px) 52vw, 100vw" className="-z-20 object-cover"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#092b30]/95 via-transparent to-black/55"/>
      <Link href="/" className="flex w-fit items-center gap-3 font-semibold"><Waves aria-hidden/> Rohrbach’s Beach Resort</Link>
      <div className="mt-12"><p className="text-sm font-medium">Sipalay · Negros Occidental</p><p className="mt-1 font-serif text-4xl sm:text-5xl lg:text-6xl">Reservations office</p></div>
    </section>
    <section className="flex flex-col justify-center px-7 py-10 sm:px-12 lg:px-16"><div className="mx-auto w-full max-w-sm">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#426360]"><ArrowLeft size={16}/> Back to the resort</Link>
      <h1 className="mb-2 mt-8 text-4xl lg:text-5xl">Owner sign-in</h1>
      <p className="mb-8 text-[#526963]">Review stay requests and manage reservations.</p>
      <OwnerLoginForm notice={message}/>
    </div></section>
  </main>;
}
