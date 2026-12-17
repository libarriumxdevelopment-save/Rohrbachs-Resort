import type { Metadata } from 'next';
import { siteUrl } from '@/lib/site-url';
import './globals.css';


export const metadata: Metadata = {
  title: {
    default: "Rohrbach's Beach Resort | Sipalay, Negros Occidental",
    template: "%s | Rohrbach's Beach Resort",
  },
  description:
    "Discover Rohrbach's Beach Resort in Sipalay, Negros Occidental. Enjoy a white sand beach, sunset views and beachfront stays with free entrance for overnight guests.",
  keywords: [
    'Rohrbach\'s Beach Resort',
    'beach resort in Sipalay',
    'Sipalay City accommodation',
    'Negros Occidental beach resort',
    'Sipalay beachfront accommodation',
    'Sipalay island hopping',
    'Negros Occidental vacation',
    'top resort in Sipalay',
    'top resort in Negros',
    'top beach resorts in Negros Occidental',
    'white sand beach in Sipalay',
    'white sand beach resort in Negros Occidental',
    'beautiful sunset in Sipalay',
    'beachfront sunset dining in Sipalay',
    'free entrance for overnight resort guests in Sipalay',
    'free beach entrance for children 12 and under in Sipalay',
    'family beach resort in Sipalay City',
    'Sipalay resort with kiddie pool',
    'pet-friendly beach resort in Sipalay',
    'beachfront house rental in Sipalay',
    'Sipalay beach villa',
    'Sipalay accommodation for groups',
    'barkada beach getaway in Negros Occidental',
    'beach camping in Sipalay',
    'tent rental in Sipalay City',
    'bring your own tent beach camping in Negros',
    'Sipalay resort with no corkage fee',
    'bring your own food beach resort in Sipalay',
    'beachfront grilling in Sipalay',
    'Sipalay beach lighthouse and observation tower',
    'Sipalay island hopping by arrangement',
  ],
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  robots: {
    index: Boolean(siteUrl),
    follow: true,
    googleBot: {
      index: Boolean(siteUrl),
      follow: true,
      'max-image-preview': 'large',
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,

};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
