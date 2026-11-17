import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/legal-page';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    "Learn about cookies and browser storage used by Rohrbach's Beach Resort's website and how to manage them.",
  alternates: { canonical: '/cookie-policy' },
};

const sections: LegalSection[] = [
  {
    heading: 'What cookies are',
    paragraphs: [
      'Cookies are small files that a website or its service providers may store in your browser. Similar technologies can help deliver pages, remember a choice, protect a service, or measure site use.',
    ],
  },
  {
    heading: 'What this site uses',
    paragraphs: [
      'The current website does not set advertising or analytics cookies, and it does not use a third-party analytics or advertising tracker. The booking inquiry form keeps the details you enter in the open page while you fill it out; it does not save them in a cookie or send them to a resort server. When you choose to send an inquiry, your device opens its messaging app and you decide whether to send the text.',
      'The website hosting or delivery provider may use strictly necessary technical storage or process request information to deliver and secure the site. Those services are governed by the provider’s own technical and privacy terms.',
    ],
  },
  {
    heading: 'Your choices',
    paragraphs: [
      'You can manage or delete cookies and site data through your browser settings. Blocking all cookies or technical storage may affect features provided by the hosting service. Because the site does not currently use optional tracking cookies, it does not show a cookie-consent banner.',
    ],
  },
  {
    heading: 'Changes',
    paragraphs: [
      'If optional analytics, advertising, or other non-essential cookies are added, this policy will be updated and any consent required by applicable law will be requested before those cookies are used.',
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Cookies and browser storage"
      title="Cookie Policy"
      introduction="This page explains cookies and similar technologies used when you visit the Rohrbach’s Beach Resort website."
      sections={sections}
    />
  );
}
