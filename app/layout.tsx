import type { Metadata } from 'next';
import { siteUrl } from '@/lib/site-url';
import './globals.css';


export const metadata: Metadata = {
  title: {
    default: "Rohrbach's Beach Resort | Sipalay, Negros Occidental",
    template: "%s | Rohrbach's Beach Resort",
  },
  description:
    "Escape to Rohrbach's Beach Resort in Sipalay City, Negros Occidental. Explore our beachfront houses, family-friendly amenities, camping, and island hopping.",
  keywords: [
    'Rohrbach\'s Beach Resort',
    'beach resort in Sipalay',
    'Sipalay City accommodation',
    'Negros Occidental beach resort',
    'Sipalay beachfront accommodation',
    'Sipalay island hopping',
    'Negros Occidental vacation',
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
