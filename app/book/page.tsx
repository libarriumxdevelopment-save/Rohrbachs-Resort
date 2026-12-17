import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import BookingForm from '@/components/booking-form';
import { siteUrlFor } from '@/lib/site-url';

const title = 'Request a stay in Sipalay';
const description = 'Request dates for the Stone House, Parola House or Villa at Rohrbach’s Beach Resort in Sipalay. The reservations team will contact you to confirm availability.';
const shareImage = siteUrlFor('/images/resort/beach_view1.webp');
const siteName = "Rohrbach's Beach Resort";
const shareTitle = `${title} | ${siteName}`;
const images = shareImage ? [{ url: shareImage, alt: 'White sand beach at the resort in Sipalay City' }] : undefined;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteUrlFor('/book') },
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    siteName,
    title: shareTitle,
    description,
    url: siteUrlFor('/book'),
    images,
  },
  twitter: { card: 'summary_large_image', title: shareTitle, description, images },
};

export default async function Book({searchParams}:{searchParams:Promise<{stay?:string}>}) {
  const {stay} = await searchParams;
  const selected = stay && ['Stone House','Villa','Parola House'].includes(stay) ? stay : 'Stone House';
  return <main className="min-h-screen bg-cream px-5 py-8 text-[#17363d] sm:py-12">
    <div className="mx-auto max-w-5xl"><Link href="/" className="font-semibold text-ocean">← Rohrbach’s Beach Resort</Link>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[2fr_3fr]">
        <section><div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-3xl bg-teal"><Image fill src="/images/resort/beach_view1.webp" alt="Beach at the resort in Sipalay" className="object-cover" sizes="(min-width:1024px) 400px, 95vw"/></div>
          <h1 className="text-4xl">Request a stay</h1><p className="mt-3">Choose your accommodation and dates. The resort will contact you to confirm availability and rates.</p>
          <Link href="/terms-of-service" className="mt-4 inline-block text-ocean underline">Booking and refund terms</Link>
        </section>
        <section aria-label="Reservation details" className="rounded-3xl border border-stone-200 bg-white px-5 pb-6 sm:px-8"><BookingForm key={selected} stay={selected}/></section>
      </div>
    </div>
  </main>;
}
