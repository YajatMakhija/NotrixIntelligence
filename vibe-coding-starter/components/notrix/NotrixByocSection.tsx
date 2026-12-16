import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  Cloud,
  Database,
  File,
  FileText,
  KeyRound,
  LockKeyhole,
  Settings2,
  UsersRound,
} from 'lucide-react';
import { SiNotion } from '@icons-pack/react-simple-icons';

import { notrixGlassInnerClass, notrixWashClass } from '@/components/notrix/NotrixTheme';

const securityFeatures = [
  {
    icon: Database,
    title: 'Nothing stored on our servers',
    description:
      'Every file, search index, and memory lives in your AWS region under your own encryption key.',
  },
  {
    icon: UsersRound,
    title: 'Existing permissions enforced',
    description:
      'People and AI agents only retrieve answers from channels and folders they already have access to.',
  },
  {
    icon: FileText,
    title: 'Every answer is verifiable',
    description:
      'Click any citation to inspect the exact source passage instead of trusting an unverified AI summary.',
  },
] as const;

function NotrixMark() {
  return (
    <span
      className="relative inline-block size-11 shrink-0 overflow-hidden bg-white"
      aria-hidden="true"
    >
      <Image
        src="/static/images/notrix-logo.png"
        alt=""
        width={1254}
        height={1254}
        className="absolute -top-2 left-1/2 size-20 max-w-none -translate-x-1/2 object-contain dark:invert"
      />
    </span>
  );
}

function DataConnector({ delay = 0 }: { delay?: number }) {
  return (
    <span
      className="flex h-7 items-center justify-center md:h-auto md:w-8 md:shrink-0"
      aria-hidden="true"
    >
      <svg
        className="hidden h-2 w-full text-neutral-300 md:block"
        viewBox="0 0 32 8"
        fill="none"
      >
        <path d="M2 4h28" stroke="currentColor" />
        <circle cx="2" cy="4" r="2" fill="currentColor" />
        <circle cx="30" cy="4" r="2" fill="currentColor" />
        <circle cx="2" cy="4" r="2.5" className="fill-secondary-600 opacity-0 motion-safe:animate-[notrix-dot-x_1.8s_ease-in-out_infinite]" style={{ animationDelay: `${delay}s` }} />
      </svg>
      <svg
        className="h-full w-2 text-neutral-300 md:hidden"
        viewBox="0 0 8 28"
        fill="none"
      >
        <path d="M4 2v24" stroke="currentColor" />
        <circle cx="4" cy="2" r="2" fill="currentColor" />
        <circle cx="4" cy="26" r="2" fill="currentColor" />
        <circle cx="4" cy="2" r="2.5" className="fill-secondary-600 opacity-0 motion-safe:animate-[notrix-dot-y_1.8s_ease-in-out_infinite]" style={{ animationDelay: `${delay}s` }} />
      </svg>
    </span>
  );
}

export function NotrixByocSection() {
  return (
    <section
      id="byoc"
      aria-labelledby="byoc-title"
      className={`scroll-mt-24 px-5 pb-16 pt-10 text-primary-950 sm:px-6 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14 ${notrixWashClass}`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Same header pattern as the other home sections: left-aligned, heading beside its description. */}
        <header className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-700">
              Built for strict security teams
            </p>
            <h2
              id="byoc-title"
              className="mt-4 font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-5xl"
            >
              Your data stays in your AWS account. Always.
            </h2>
          </div>
          <p className="max-w-xl text-pretty text-base leading-7 text-neutral-600 sm:text-lg">
            Most AI search tools ask you to upload every Slack message and
            document to their cloud. Notrix flips that model: your files, search
            index, memory, and AI calls stay inside your own AWS account.
          </p>
        </header>

        <div className={`mt-10 p-5 sm:p-7 lg:mt-12 ${notrixGlassInnerClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-medium text-neutral-500">
              How your cloud and Notrix stay separate
            </h3>
            <span className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium uppercase text-neutral-600">
              Bring your own cloud
            </span>
          </div>

          <div className="mt-6 grid items-stretch lg:grid-cols-[minmax(0,1fr)_6rem_minmax(0,3fr)]">
            <div className="rounded-lg border border-neutral-200 bg-white p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <NotrixMark />
                <div>
                  <h4 className="font-semibold">Notrix</h4>
                  <p className="mt-1 text-sm text-neutral-500">Setup &amp; health only</p>
                </div>
              </div>
              <ul className="mt-5 space-y-5 border-t border-neutral-200 pt-5 text-sm leading-relaxed text-neutral-600">
                <li className="flex items-center gap-3">
                  <Settings2
                    className="size-5 shrink-0 text-primary-950"
                    aria-hidden="true"
                  />
                  Guided setup &amp; updates
                </li>
                <li className="flex items-center gap-3">
                  <Activity
                    className="size-5 shrink-0 text-primary-950"
                    aria-hidden="true"
                  />
                  Uptime &amp; health checks
                  <span className="relative ml-auto flex size-2" aria-hidden="true">
                    <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                    <span className="relative size-2 rounded-full bg-emerald-500" />
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 py-5 text-neutral-400 lg:px-2 lg:py-0">
              <span className="text-xs font-medium text-neutral-500">
                Control only
              </span>
              <svg
                className="hidden h-4 w-full lg:block"
                viewBox="0 0 88 16"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="3" cy="8" r="2.5" fill="currentColor" />
                <path d="M3 8h79" stroke="currentColor" strokeDasharray="4 5" className="motion-safe:animate-[notrix-dash_1.2s_linear_infinite]" />
                <path
                  d="m76 2 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <svg
                className="h-8 w-4 lg:hidden"
                viewBox="0 0 16 32"
                fill="none"
                aria-hidden="true"
              >
                <path d="M8 1v28" stroke="currentColor" strokeDasharray="4 4" className="motion-safe:animate-[notrix-dash_1.2s_linear_infinite]" />
                <path
                  d="m2 23 6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <div className="min-w-0 rounded-lg border border-secondary-100 bg-neutral-50/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="flex items-center gap-3 font-medium">
                  <Cloud className="size-6" aria-hidden="true" />
                  Your AWS account
                </h4>
                <span className="rounded-full border border-secondary-200 bg-white px-2 py-1 text-xs font-medium text-secondary-700">
                  All company data stays here
                </span>
              </div>

              <div className="mt-5 flex flex-col md:flex-row md:items-stretch">
                <div className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-lg border border-neutral-200 bg-white px-3 py-5 text-center">
                  <div
                    className="flex h-11 items-center gap-4"
                    aria-hidden="true"
                  >
                    <Image
                      src="/static/images/integrations/slack.svg"
                      alt=""
                      width={28}
                      height={28}
                      className="size-7"
                    />
                    <SiNotion className="size-7" />
                    <File className="size-6" />
                  </div>
                  <h5 className="mt-3 text-base font-medium">Your sources</h5>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-500">
                    Connected tools &amp; files
                  </p>
                </div>
                <DataConnector />
                <div className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-lg border border-secondary-200 bg-white px-3 py-5 text-center motion-safe:animate-[notrix-glow_3.6s_ease-in-out_infinite]">
                  <NotrixMark />
                  <h5 className="mt-3 text-base font-medium">Company memory</h5>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-500">
                    Docs, index &amp; approved facts
                  </p>
                </div>
                <DataConnector delay={0.9} />
                <div className="flex min-w-0 flex-1 flex-col items-center justify-center rounded-lg border border-neutral-200 bg-white px-3 py-5 text-center">
                  <div
                    className="flex h-11 items-center gap-4"
                    aria-hidden="true"
                  >
                    <FileText className="size-6" />
                    <KeyRound className="size-6" />
                  </div>
                  <h5 className="mt-3 text-base font-medium">
                    Cited answers
                  </h5>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-500">
                    Filtered by user permissions
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 text-neutral-500">
                <span
                  className="relative h-px flex-1 overflow-hidden bg-neutral-200"
                  aria-hidden="true"
                >
                  <span className="absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(90deg,transparent,#1D4ED8,transparent)] opacity-0 motion-safe:animate-[notrix-sweep_3s_ease-in-out_infinite] motion-safe:opacity-100" />
                </span>
                <p className="flex items-center gap-2 text-center text-xs leading-relaxed">
                  <LockKeyhole className="size-4 shrink-0" aria-hidden="true" />
                  Files, indexes, and secrets stay encrypted inside your AWS account
                </p>
                <span
                  className="h-px flex-1 bg-neutral-200"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-neutral-500">
            Source icons represent connections to external services, not
            services hosted in your AWS account. AI processing follows the
            provider and model policies configured for your deployment.
          </p>
        </div>

        <div className="mt-8 grid divide-y divide-neutral-200 md:grid-cols-3 md:divide-x md:divide-y-0">
          {securityFeatures.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex gap-5 py-6 first:pt-0 last:pb-0 md:px-7 md:py-2 md:first:pl-0 md:last:pr-0"
            >
              <Icon
                className="mt-1 size-7 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <h3 className="text-base font-medium">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-9 text-center">
          <Link
            href="/security"
            className="inline-flex items-center gap-1.5 rounded-sm text-sm text-neutral-600 underline decoration-secondary-300 underline-offset-8 transition-colors hover:text-primary-950 hover:decoration-secondary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-600 focus-visible:ring-offset-4"
          >
            Explore our security architecture
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
