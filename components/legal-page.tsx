import type { ReactNode } from 'react';

type LegalSection = {
  heading: string;
  paragraphs?: ReactNode[];
  bullets?: ReactNode[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  introduction: string;
  sections: LegalSection[];
};

const legalLinks = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-of-service', label: 'Terms of Service' },
  { href: '/cookie-policy', label: 'Cookie Policy' },
];

export default function LegalPage({ eyebrow, title, introduction, sections }: LegalPageProps) {
  return (
    <main className="min-h-screen bg-cream text-slate-800">
      <header className="border-b border-[#E8E2D9] bg-white/90">
        <div className="container-shell flex flex-wrap items-center justify-between gap-4 py-5">
          <a href="/" className="font-serif text-xl font-bold text-ocean">
            Rohrbach&apos;s Beach Resort
          </a>
          <nav aria-label="Main navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            <a href="/" className="transition hover:text-ocean">Resort</a>
            <a href="/#accommodations" className="transition hover:text-ocean">Accommodations</a>
            <a href="/#contact" className="transition hover:text-ocean">Contact</a>
          </nav>
        </div>
      </header>

      <article className="container-shell max-w-4xl py-12 sm:py-16">
        <a href="/" className="text-sm font-medium text-teal transition hover:text-ocean">
          ← Back to the resort
        </a>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-teal">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold text-ocean sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{introduction}</p>
        <p className="mt-4 text-sm text-slate-500">
          Last updated: <time dateTime="2026-11-17">November 17, 2026</time>
        </p>

        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <section key={section.heading} className="rounded-2xl border border-[#E8E2D9] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-ocean">{section.heading}</h2>
              {section.paragraphs?.map((paragraph, index) => (
                <p key={index} className="mt-4 leading-7 text-slate-600">{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-slate-600">
                  {section.bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="mt-10 rounded-2xl bg-[#EAF7F5] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-ocean">Questions or booking help?</h2>
          <p className="mt-2 leading-7 text-slate-600">
            Call or text Carmela or Christoph at{' '}
            <a href="tel:+639971966647" className="font-semibold text-teal underline underline-offset-2">
              0997 196 6647
            </a>
            . Booking inquiries are handled from 9:00 AM to 5:00 PM.
          </p>
        </aside>
      </article>

      <footer className="border-t border-[#E8E2D9] bg-white">
        <div className="container-shell flex flex-col gap-4 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className="font-medium text-ocean">Rohrbach&apos;s Beach Resort</a>
          <nav aria-label="Legal navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-ocean">{link.label}</a>
            ))}
          </nav>
        </div>
      </footer>
    </main>
  );
}

export type { LegalSection };
