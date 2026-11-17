import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/legal-page';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    "Learn how Rohrbach's Beach Resort handles booking inquiries and personal information under the Philippine Data Privacy Act of 2012.",
  alternates: { canonical: '/privacy-policy' },
};

const sections: LegalSection[] = [
  {
    heading: 'Who is responsible for your information?',
    paragraphs: [
      "Rohrbach's Beach Resort, at Sitio Opao, Barangay IV, Sipalay City, Negros Occidental, is responsible for personal information it receives for resort inquiries and reservations.",
      <>For privacy questions or requests, call or text <a className="font-semibold text-teal underline" href="tel:+639971966647">0997 196 6647</a> and ask for the person handling privacy matters.</>,
    ],
  },
  {
    heading: 'Information we handle and how the inquiry form works',
    paragraphs: [
      'The inquiry form asks for your name, phone number, check-in and check-out dates, guest count, preferred accommodation, and any message you choose to add.',
      'The form does not submit these details to a resort server. When you select “Send Inquiry,” your device opens its messaging app with a text prepared for the resort. You decide whether to send it. The resort receives the information only if you send the message or provide it through a call or another direct contact.',
      'Your device, mobile carrier, messaging provider, and the website hosting provider may process technical information under their own privacy terms when you use their services.',
    ],
  },
  {
    heading: 'Why information is used',
    paragraphs: [
      'Information shared with the resort is used to reply to questions, check availability, prepare or manage a reservation, communicate important stay details, and meet applicable legal obligations. The resort does not sell personal information or use booking inquiries for automated decisions.',
    ],
  },
  {
    heading: 'Sharing and retention',
    paragraphs: [
      'Information is shared only when needed to manage your inquiry or stay, with service providers involved in communications or record keeping, when you request or authorize it, or when disclosure is required by law. Your mobile carrier and messaging app handle any text you choose to send.',
      'Messages and reservation records are kept only as long as reasonably needed to respond, manage the stay, resolve disputes, and satisfy legal record-keeping requirements. Contact the resort to ask about a specific record or request its deletion; some records may need to be retained where the law requires it.',
    ],
  },
  {
    heading: 'Your rights under the Data Privacy Act of 2012',
    paragraphs: [
      'The resort handles personal information in accordance with Republic Act No. 10173, its Implementing Rules and Regulations, and applicable National Privacy Commission guidance. Depending on the circumstances and applicable law, you may ask to be informed about processing, access or correct information, object to or withdraw consent for processing, request erasure or blocking, seek damages, or file a complaint with the National Privacy Commission. Data portability rights apply where provided by law.',
      <>To make a request, call or text the privacy contact above and describe the information or right involved. You may also visit the <a href="https://privacy.gov.ph/" target="_blank" rel="noreferrer" className="font-semibold text-teal underline">National Privacy Commission</a>.</>,
    ],
  },
  {
    heading: 'Security and children’s information',
    paragraphs: [
      'Reasonable safeguards are used for information handled by the resort. Please do not include passwords, payment-card details, government identification numbers, or other sensitive information in a booking message unless the resort specifically requests it through an appropriate channel.',
      'The site is intended for adults arranging a stay. A parent or guardian should provide any information about a child that is needed for a reservation.',
    ],
  },
  {
    heading: 'Changes to this policy',
    paragraphs: [
      'This notice may be updated when the website or the resort’s handling of inquiries changes. The date at the top of this page shows when it was last reviewed.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Your information"
      title="Privacy Policy"
      introduction="This notice explains how we handle information when you browse the site or contact Rohrbach’s Beach Resort about a stay."
      sections={sections}
    />
  );
}
