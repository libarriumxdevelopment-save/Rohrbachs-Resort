import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/legal-page';

export const metadata: Metadata = {
  title: 'Terms of Service & Refund Policy',
  description:
    "Read Rohrbach's Beach Resort booking, guest, cancellation, and refund terms for stays in Sipalay City, Negros Occidental.",
  alternates: { canonical: '/terms-of-service' },
};

const sections: LegalSection[] = [
  {
    heading: 'Website and booking inquiries',
    paragraphs: [
      'This website provides resort information and a way to send an inquiry. Submitting the form is a request for information, not a confirmed reservation. A stay is booked only after the resort confirms the dates, accommodation, guest count, total price, payment arrangements, and applicable cancellation terms directly with you.',
      'Availability, amenities, and rates can change. Confirm the current details with the resort before making travel plans or sending payment. The written booking confirmation controls if it differs from general website information.',
    ],
  },
  {
    heading: 'Rates and payment safety',
    paragraphs: [
      'The accommodation rates shown are based on the stated room-use options and guest capacities. An extra person is ₱500 per person. Any deposit, due date, balance, or additional charge will be explained and agreed in the booking confirmation before payment.',
      'The website does not accept or process payments. Verify payment instructions with the resort by calling or texting 0997 196 6647 before sending money. The listed GCash contact is Carmela Canete, 0906 746 3910. Never rely on changed payment details sent by an unverified account.',
    ],
  },
  {
    heading: 'Guest guidelines',
    bullets: [
      'Pets are allowed. Guests may bring their own food, and there is no corkage fee.',
      'There is no entrance fee for overnight house guests. Children aged 12 and below are free of entrance fee.',
      'Grilling is available upon request. Soaps, shampoos, and other toiletries are not provided.',
      'The kiddie pool is approximately 2–3 feet deep and intended for children. Children must be supervised by a responsible adult at all times.',
      'Guests are responsible for providing accurate booking details, respecting the property and other guests, and following safety instructions during their stay.',
    ],
  },
  {
    heading: 'Cancellation and refund policy',
    paragraphs: [
      'The following schedule applies to amounts paid toward a confirmed accommodation booking, unless different terms are clearly stated and agreed in the written booking confirmation:',
    ],
    bullets: [
      <>Cancellation at least <strong>7 days before check-in</strong>: refund of 100% of the amount paid.</>,
      <>Cancellation <strong>3 to 6 days before check-in</strong>: refund of 50% of the amount paid.</>,
      <>Cancellation <strong>less than 72 hours before check-in</strong>, or a no-show: no refund.</>,
      <>If the resort cancels or cannot provide the confirmed accommodation, you may choose a new date subject to availability or receive a full refund of amounts paid for the affected booking.</>,
    ],
  },
  {
    heading: 'How to request a cancellation or refund',
    paragraphs: [
      'Call or text 0997 196 6647 as soon as possible. Include the booking name, stay dates, and the phone number used for the reservation. The cancellation time is when the resort receives your request.',
      'Approved refunds are returned through the original payment method where practical and processed within 10 business days. Your bank, e-wallet, or payment provider may take additional time to post the funds. Date changes are subject to availability and may change the price.',
    ],
  },
  {
    heading: 'Disruptions, liability, and applicable law',
    paragraphs: [
      'If a serious event outside either party’s reasonable control affects a stay, contact the resort promptly to discuss available date changes or refunds required by applicable law. Nothing in these terms limits rights that cannot be waived under Philippine law.',
      'Use of the beach, water, boats, and outdoor areas involves ordinary risks. Follow posted instructions and the resort team’s safety guidance, and supervise children. To the extent permitted by law, the resort is not responsible for loss caused by a guest’s failure to take reasonable care.',
      'These terms are governed by Philippine law. If one provision cannot be enforced, the remaining provisions continue to apply.',
    ],
  },
  {
    heading: 'Contact',
    paragraphs: [
      'For booking, cancellation, or terms questions, call or text 0997 196 6647 between 9:00 AM and 5:00 PM. The resort is located at Sitio Opao, Barangay IV, Sipalay City, Negros Occidental.',
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      eyebrow="Bookings and guest information"
      title="Terms of Service & Refund Policy"
      introduction="Please review these booking, guest, cancellation, and refund terms before confirming a stay at Rohrbach’s Beach Resort."
      sections={sections}
    />
  );
}
