import type { Metadata } from 'next';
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
  metadataBase: new URL('https://rohrbachsbeachresort.com'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  openGraph: {
    title: "Rohrbach's Beach Resort | Sipalay, Negros Occidental",
    description:
      'Find beachfront stays, camping, dining, and island-hopping adventures at our family-friendly resort in Sipalay City.',
    type: 'website',
    locale: 'en_PH',
    url: 'https://rohrbachsbeachresort.com',
    siteName: "Rohrbach's Beach Resort",
    images: [
      {
        url: '/images/resort/drone_view3.webp',
        width: 2048,
        height: 2008,
        alt: "Aerial view of Rohrbach's Beach Resort in Sipalay City",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Rohrbach's Beach Resort | Sipalay, Negros Occidental",
    description:
      'Discover beachfront stays, camping, and island hopping at Rohrbach’s Beach Resort in Sipalay City.',
    images: ['/images/resort/drone_view3.webp'],
  },
};

const resortStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: "Rohrbach's Beach Resort",
  description:
    'A family-friendly beach resort with beachfront accommodation, camping, dining, and island hopping in Sipalay City, Negros Occidental.',
  url: 'https://rohrbachsbeachresort.com',
  image: 'https://rohrbachsbeachresort.com/images/resort/drone_view3.webp',
  telephone: '+639971966647',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sitio Opao, Barangay IV',
    addressLocality: 'Sipalay City',
    addressRegion: 'Negros Occidental',
    addressCountry: 'PH',
  },
  amenityFeature: [
    'White-sand beach',
    'Lighthouse and observation tower',
    'Camping area',
    'Beachfront dining and grilling',
    'Island hopping by arrangement',
    'Parking',
    'Convenience store',
    'Kiddie pool',
  ].map((name) => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true,
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(resortStructuredData) }}
        />
      </body>
    </html>
  );
}
