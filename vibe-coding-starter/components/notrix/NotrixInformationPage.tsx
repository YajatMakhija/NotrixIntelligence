import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { NotrixDemoDialog, NotrixDemoTrigger } from '@/components/notrix/NotrixDemoDialog';
import { NotrixFooter } from '@/components/notrix/NotrixFooter';
import { NotrixHeader } from '@/components/notrix/NotrixHeader';
import {
  NotrixGlassFrame,
  NotrixRibbon,
  notrixCtaClass,
  notrixEyebrowClass,
} from '@/components/notrix/NotrixTheme';

type InformationSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

const toSectionId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function NotrixInformationPage({
  eyebrow,
  title,
  introduction,
  sections,
  updated = 'October 20, 2026',
}: {
  eyebrow: string;
  title: string;
  introduction: string;
  sections: InformationSection[];
  updated?: string;
}) {
  return (
    <div className="notrix-site w-full overflow-x-clip bg-white text-neutral-950">
      <div className="mx-auto w-full max-w-screen-2xl px-3 pt-3 sm:px-5 sm:pt-6">
        <NotrixHeader />
      </div>

      <section className="relative overflow-hidden">
        <NotrixRibbon className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] w-full opacity-75 sm:h-[250px] lg:h-[290px]" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 pb-24 pt-14 sm:px-6 sm:pb-28 sm:pt-20">
          <div className="max-w-xl">
            <p className={notrixEyebrowClass}>{eyebrow}</p>
            <h1 className="mt-5 font-serif text-balance text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-neutral-950 sm:text-[52px]">
              {title}
            </h1>
            <p className="mt-5 text-base leading-7 text-neutral-700 sm:text-lg">
              {introduction}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-neutral-500">
              Last updated · {updated}
            </p>
          </div>
        </div>
      </section>

      <main className="relative z-10 -mt-14 px-5 pb-16 sm:-mt-16 sm:px-6 sm:pb-24">
        <NotrixGlassFrame
          className="mx-auto max-w-4xl"
          innerClassName="bg-white/90 px-5 py-6 sm:px-10 sm:py-8"
        >
          {/* Compact section jump-links */}
          <nav
            aria-label="Page sections"
            className="flex flex-wrap gap-2 border-b border-neutral-200 pb-5"
          >
            {sections.map((section, index) => (
              <a
                key={section.title}
                href={`#${toSectionId(section.title)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-950"
              >
                <span className="font-mono text-[10px] text-secondary-700">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{section.title}</span>
              </a>
            ))}
          </nav>

          {/* Structured 2-column editorial sections */}
          <div className="divide-y divide-neutral-200">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={toSectionId(section.title)}
                className="grid scroll-mt-24 gap-3 py-8 md:grid-cols-[220px_1fr] md:gap-8"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-secondary-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-1 text-lg font-semibold text-primary-950">
                    {section.title}
                  </h2>
                </div>
                <div className="max-w-prose space-y-4 text-sm leading-7 text-neutral-600">
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2 pl-5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="list-disc pl-1">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-2 flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:flex-row sm:items-center">
            <div className="text-sm text-neutral-600">
              <p className="font-semibold text-primary-950">Questions about this page?</p>
              <p className="mt-1">
                Reach us directly at{' '}
                <Link
                  href="mailto:yajat@notrix.si"
                  className="font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4"
                >
                  yajat@notrix.si
                </Link>
                .
              </p>
            </div>
            <NotrixDemoTrigger className={`${notrixCtaClass} shrink-0 whitespace-nowrap`}>
              Book a demo
              <ArrowRight className="size-4" aria-hidden="true" />
            </NotrixDemoTrigger>
          </div>
        </NotrixGlassFrame>
      </main>

      <NotrixFooter />
      <NotrixDemoDialog />
    </div>
  );
}
