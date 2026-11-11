import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rohrbach\'s Beach Resort | Sipalay, Negros Occidental',
  description:
    'Experience beachfront escapes, tropical accommodations, and island adventures at Rohrbach\'s Beach Resort in Sipalay, Negros Occidental.',
  keywords: [
    'Rohrbach\'s Beach Resort',
    'Sipalay beach resort',
    'Negros Occidental accommodation',
    'beachfront resort',
    'Philippines vacation',
  ],
  metadataBase: new URL('https://rohrbachsbeachresort.com'),
  openGraph: {
    title: 'Rohrbach\'s Beach Resort',
    description: 'Your tropical escape in Sipalay, Philippines.',
    type: 'website',
    locale: 'en_PH',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
