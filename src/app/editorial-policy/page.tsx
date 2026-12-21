import type { Metadata } from 'next';
import Link from 'next/link';

import { SiteHeader, SiteFooter } from '@/components/layout/site-chrome';

const DESCRIPTION =
  'How Hangar 101 reports aviation news: official sources, original writing, corrections policy and contact.';

export const metadata: Metadata = {
  title: 'Editorial Policy',
  description: DESCRIPTION,
  alternates: { canonical: 'https://hangar101.app/editorial-policy' },
  openGraph: { type: 'website', title: 'Editorial Policy • Hangar 101', description: DESCRIPTION, url: 'https://hangar101.app/editorial-policy' },
};

const SECTIONS: { heading: string; paragraphs: string[] }[] = [
  {
    heading: 'What we publish',
    paragraphs: [
      'Hangar 101 Aviation News explains aviation stories for the people who maintain aircraft: airworthiness directives, safety investigations, regulation and industry developments. We do not chase speed. Our aim is to say what happened, why it matters technically, and what a maintenance professional should learn from it.',
      'Alongside the news we publish a Deep dive on selected stories — a study section on the system, the cause and the fix — and link stories to our History of Aviation, Investigation Cases and Training courses where the lesson lives.',
    ],
  },
  {
    heading: 'Sources and attribution',
    paragraphs: [
      'Stories are written from primary, official sources wherever they exist: regulators (FAA, EASA, Transport Canada, ANAC), investigation authorities (NTSB, TSB Canada, AAIB, CENIPA and their peers) and the documents they publish. Where a story relies on a specific document, we name it and link it.',
      'All text is original house writing. We do not copy press releases, other outlets, or copyrighted manuals. Images are public-domain or officially cleared material, credited in the caption; where an image shows the aircraft type rather than the specific aircraft, the caption says so.',
      'In accident and incident reporting we distinguish the official findings of the investigating authority from contributing factors and from our own technical explanation. We never present a hypothesis as an official conclusion, and we state loss of life plainly and without sensationalism.',
    ],
  },
  {
    heading: 'Corrections',
    paragraphs: [
      'If we get something wrong, we fix it in the open. Material corrections are made in the article itself, and the correction is noted where a reader who saw the earlier version would notice it. Dates, document numbers and applicability are checked against the primary source before publication; a proposed rule is never reported as a final requirement.',
      'Spotted an error? Tell us — see Contact below. A technical error corrected quickly is worth more to us than a perfect-looking archive.',
    ],
  },
  {
    heading: 'Independence',
    paragraphs: [
      'Editorial content is not for sale. No sponsor, advertiser or partner reviews, approves or influences our stories, Deep dives or investigation cases. If sponsorship ever appears on this site, it will be labelled as such and kept separate from editorial conclusions.',
      'Training and exam-preparation content follows a stricter house rule: companies are not named in training material. News reporting names organisations where the facts require it.',
    ],
  },
  {
    heading: 'Disclaimer',
    paragraphs: [
      'Aviation News is educational journalism, not maintenance data. Nothing here replaces the approved maintenance manual, an airworthiness directive, or your organisation\u2019s procedures. Always work from the current approved documentation for your aircraft and licence.',
    ],
  },
];

export default function EditorialPolicyPage() {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader />
      <main className="page-shell mx-auto w-full max-w-3xl flex-1 space-y-6 py-8">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0b1e3a]">Editorial Policy</h1>
          <p className="mt-1 text-sm text-[#64748b]">
            How <Link href="/aviation-news" className="font-semibold text-[#b45309]">Aviation News</Link> is reported,
            sourced and corrected.
          </p>
        </div>
        {SECTIONS.map((s) => (
          <section key={s.heading} className="rounded-[20px] border border-[#d7dee8] bg-white p-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
            <h2 className="font-display text-lg font-bold text-[#0b1e3a]">{s.heading}</h2>
            <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-[#334155]">
              {s.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}
        <section className="rounded-[20px] border border-[#d7dee8] bg-white p-6 shadow-[0_8px_28px_rgba(13,33,63,0.05)]">
          <h2 className="font-display text-lg font-bold text-[#0b1e3a]">Contact</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">
            Corrections, tips and questions about a story go through our{' '}
            <Link href="/feedback" className="font-semibold text-[#b45309]">feedback page</Link>.
            Please include the article title and, for corrections, the primary source that shows the error.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
