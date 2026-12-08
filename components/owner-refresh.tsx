'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function OwnerRefresh() {
  const router = useRouter();
  useEffect(() => {
    const refresh = () => { if (!document.hidden && !document.querySelector('details[open]')) router.refresh(); };
    const interval = window.setInterval(refresh, 30000);
    document.addEventListener('visibilitychange', refresh);
    return () => {window.clearInterval(interval); document.removeEventListener('visibilitychange', refresh);};
  }, [router]);
  return <button className="text-sm font-semibold underline" onClick={() => router.refresh()}>Refresh bookings</button>;
}
