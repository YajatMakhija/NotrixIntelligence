'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CloudCog,
  FileText,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

import {
  NotrixDemoDialog,
  NotrixDemoTrigger,
} from '@/components/notrix/NotrixDemoDialog';
import { NotrixFooter } from '@/components/notrix/NotrixFooter';
import { NotrixHeader } from '@/components/notrix/NotrixHeader';
import {
  NotrixRibbon,
  notrixCtaClass,
  notrixEyebrowClass,
  notrixFocusRing,
  notrixGlassInnerClass,
  notrixGlassOuterClass,
  notrixSecondaryCtaClass,
} from '@/components/notrix/NotrixTheme';

// Illustrative questions, not customer quotes.
const useCases = [
  {
    team: 'Sales and customer success',
    question: 'What did we agree with this customer, and where is it written?',
    body: 'Find the signed terms instead of an older draft or a half-remembered thread, with the agreement cited.',
  },
  {
    team: 'Onboarding new people',
    question: 'Where is our process for approving a refund?',
    body: 'New joiners get answers from the real documents on day one, without waiting for a colleague to reply.',
  },
  {
    team: 'Product and engineering',
    question: 'Why did we change the onboarding flow?',
    body: 'Recover the reasoning behind a decision, with the retro and the Slack thread it came from.',
  },
  {
    team: 'Operations and policy',
    question: 'What is our current travel policy?',
    body: 'Answer from the latest approved version. When a source is replaced, knowledge based on the old one is flagged for review.',
  },
] as const;

// Same facts as the home page: Slack, citations, the customer's AWS account, approved memory.
const productPoints = [
  {
    icon: MessageSquareText,
    title: 'Ask in Slack',
    body: 'Ask a question in plain language from Slack. The answer comes back in the same conversation.',
  },
  {
    icon: FileText,
    title: 'Cited or refused',
    body: 'Notrix answers only from connected sources and shows the ones it used. If it cannot cite a source, it does not answer.',
  },
  {
    icon: CloudCog,
    title: 'Runs in your AWS account',
    body: 'Files and search data stay in your own AWS account. AI calls use your own model key, and your knowledge is not used to train shared models.',
  },
  {
    icon: ShieldCheck,
    title: 'Memory you approve',
    body: 'Notrix suggests what to remember and an administrator approves it. Memory is marked stale when its source changes.',
  },
];

// What happens to one question, from Slack to a cited answer.
const steps = [
  {
    title: 'Ask',
    body: 'Ask Notrix a question in Slack, in plain language, the way you would ask a teammate.',
  },
  {
    title: 'Search',
    body: 'Notrix searches the sources you connected. The search runs inside your own AWS account.',
  },
  {
    title: 'Check',
    body: 'Only passages that support the answer are kept. If nothing does, Notrix says so instead of guessing.',
  },
  {
    title: 'Answer',
    body: 'A short answer is written by the AI model you choose, and every source it used is cited.',
  },
  {
    title: 'Remember',
    body: 'Useful facts become memory suggestions. An administrator approves them, and they go stale when the source changes.',
  },
] as const;

const STEP_MS = 6000;

function StageConsoleBody({ active }: { active: number }) {
  if (active === 0) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
            <span className="font-semibold text-neutral-900">Mila Costa</span>
            <span className="font-mono text-[11px]">#product · 10:14 AM</span>
          </div>
          <p className="mt-2.5 text-sm leading-6 text-neutral-800">
            <span className="font-semibold text-secondary-700">@Notrix</span>{' '}
            why did we change the onboarding flow?
          </p>
        </div>

        <div className="space-y-2 rounded-xl border border-neutral-200 bg-white p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-neutral-500">Caller identity</span>
            <span className="font-mono text-[11px] font-medium text-neutral-800">
              Mila Costa · Member
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-neutral-200 pt-2">
            <span className="text-neutral-500">Allowed scope</span>
            <span className="font-mono text-[11px] font-medium text-secondary-700">
              Shared + #product sources
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (active === 1) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700">
            <Search className="size-3.5 text-secondary-700" aria-hidden="true" />
            Hybrid retrieval inside your AWS VPC
          </span>
          <span className="rounded border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[10.5px] text-neutral-600">
            140 ms
          </span>
        </div>

        <ul className="space-y-2">
          {[
            ['Google Drive · Pilot Retro — Mar 12', '4 matches'],
            ['Slack · #product & #onboarding', '3 matches'],
            ['Notion · Onboarding Spec (2024)', '1 match'],
            ['Jira · ENG-204 Setup flow', '2 matches'],
          ].map(([source, count]) => (
            <li
              key={source}
              className="flex items-center justify-between gap-3 rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5 text-xs"
            >
              <span className="truncate font-medium text-neutral-800">{source}</span>
              <span className="shrink-0 font-mono text-[11px] font-medium text-secondary-700">
                {count}
              </span>
            </li>
          ))}
        </ul>

        <p className="font-mono text-[11px] text-neutral-500">
          pgvector + lexical search · Private RDS subnet · Zero external storage
        </p>
      </div>
    );
  }

  if (active === 2) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-neutral-700">
            Evidence &amp; recency verification
          </span>
          <span className="font-mono text-[11px] text-neutral-500">
            2 kept · 1 filtered
          </span>
        </div>

        <ul className="space-y-2.5">
          {[
            {
              title: 'Pilot Retro — Mar 12',
              status: 'Verified · 0.94',
              kept: true,
            },
            {
              title: '#product thread — Mar 14',
              status: 'Verified · 0.91',
              kept: true,
            },
            {
              title: 'Onboarding Spec (2024)',
              status: 'Superseded',
              kept: false,
            },
          ].map((row) => (
            <li
              key={row.title}
              className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-3.5 py-3 text-xs"
            >
              <span
                className={
                  row.kept
                    ? 'font-medium text-neutral-900'
                    : 'text-neutral-500 line-through decoration-neutral-400'
                }
              >
                {row.title}
              </span>
              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10.5px] font-medium ${
                  row.kept
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300'
                    : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300'
                }`}
              >
                {row.kept ? (
                  <Check className="size-3" aria-hidden="true" />
                ) : (
                  <X className="size-3" aria-hidden="true" />
                )}
                {row.status}
              </span>
            </li>
          ))}
        </ul>

        <p className="text-xs text-neutral-500">
          If no passage supports an answer, Notrix abstains instead of guessing.
        </p>
      </div>
    );
  }

  if (active === 3) {
    return (
      <div className="space-y-3">
        <div className="space-y-3 rounded-xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-neutral-950">Notrix</span>
              <span className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-neutral-600">
                APP
              </span>
            </div>
            <span className="font-mono text-[11px] text-secondary-700">Cited answer</span>
          </div>

          <p className="text-sm leading-6 text-neutral-800">
            Onboarding was simplified on March 12 after pilot feedback showed drop-offs during manual IAM key entry{' '}
            <span className="font-mono text-xs font-semibold text-secondary-700">[1]</span>.
            The flow now uses two CloudFormation stacks{' '}
            <span className="font-mono text-xs font-semibold text-secondary-700">[2]</span>.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            <span className="rounded border border-secondary-200 bg-secondary-50 px-2 py-0.5 font-mono text-[11px] font-medium text-secondary-800">
              [1] Pilot Retro · Mar 12
            </span>
            <span className="rounded border border-secondary-200 bg-secondary-50 px-2 py-0.5 font-mono text-[11px] font-medium text-secondary-800">
              [2] #product · Mar 14
            </span>
          </div>
        </div>

        <p className="font-mono text-[11px] text-neutral-500">
          Secret redaction: Passed · Model: Amazon Bedrock (us-east-1)
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="space-y-3 rounded-xl border border-neutral-200 bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded border border-secondary-200 bg-secondary-50 px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase text-secondary-800">
            Proposed decision
          </span>
          <span className="font-mono text-[11px] text-neutral-500">
            Exact quote verified
          </span>
        </div>

        <p className="text-sm font-medium leading-6 text-neutral-950">
          Workspace setup uses two CloudFormation stacks instead of manual AWS IAM keys.
        </p>

        <p className="border-l-2 border-secondary-500 pl-3 text-xs leading-5 text-neutral-600">
          “Switched onboarding to two CloudFormation stacks to eliminate manual IAM key setup.” — Pilot Retro
        </p>

        <div className="flex items-center gap-2 pt-1">
          <span className="rounded-lg bg-neutral-950 px-3 py-1.5 text-xs font-semibold text-white">
            Approve memory
          </span>
          <span className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-600">
            Reject
          </span>
        </div>
      </div>
    </div>
  );
}

function HowNotrixWorks() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    const timer = window.setTimeout(
      () => setActive((active + 1) % steps.length),
      STEP_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, auto]);

  return (
    <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
      <style>{`
        @keyframes notrix-step { from { width: 0 } to { width: 100% } }
        .notrix-step-bar { animation: notrix-step ${STEP_MS}ms linear forwards; }
        @media (prefers-reduced-motion: reduce) { .notrix-step-bar { animation: none; } }
      `}</style>

      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.15fr] lg:items-center lg:gap-12 lg:p-12">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary-700">
            Request lifecycle
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-neutral-950 sm:text-4xl">
            How Notrix works
          </h2>
          <ol className="mt-8 lg:mt-10">
            {steps.map((step, index) => {
              const open = index === active;
              return (
                <li key={step.title} className="border-b border-neutral-200">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`step-${index}`}
                      onClick={() => {
                        setActive(index);
                        setAuto(false);
                      }}
                      className={`flex w-full items-center gap-6 rounded py-4 text-left ${notrixFocusRing}`}
                    >
                      <span
                        className={`w-6 font-mono text-sm font-semibold tabular-nums ${open ? 'text-secondary-700' : 'text-neutral-500'}`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-lg font-medium text-neutral-950">
                        {step.title}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`step-${index}`}
                    hidden={!open}
                    className="pb-5 pl-12 pr-4"
                  >
                    <p className="max-w-md text-sm leading-6 text-neutral-600">
                      {step.body}
                    </p>
                  </div>
                  <div className="-mb-px h-0.5">
                    {open && (
                      <div
                        key={`${active}-${auto}`}
                        className={`h-full bg-secondary-600 ${auto ? 'notrix-step-bar' : 'w-full'}`}
                      />
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Concrete Stage Console Window */}
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-100/70 px-4 py-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-neutral-700">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              notrix-vpc-prod
            </span>
            <span className="rounded border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[10.5px] font-semibold text-secondary-700">
              STEP 0{active + 1} / 05 · {steps[active].title.toUpperCase()}
            </span>
          </div>

          <div className="flex min-h-[300px] flex-col justify-center p-5 sm:p-6">
            <StageConsoleBody active={active} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 border-t border-neutral-200 bg-neutral-100/70 px-3 py-2.5">
            {steps.map((step, index) => {
              const current = index === active;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => {
                    setActive(index);
                    setAuto(false);
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs transition-colors ${notrixFocusRing} ${
                    current
                      ? 'border border-neutral-200 bg-white font-semibold text-secondary-700 shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {step.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// Sizes are in em so the whole artboard scales from one font size (1em = 16px at 608px wide).
function ProductIllustration() {
  return (
    <figure className="relative mx-auto w-full max-w-[560px] [container-type:inline-size] md:max-w-[608px] lg:mx-0 lg:ml-auto [@media(min-width:1440px)]:-mr-[34px]">
      <figcaption className="sr-only">
        Illustration: a teammate asks why the onboarding flow changed, and
        Notrix answers with a decision summary citing two sources, a pilot retro
        document and a Slack thread.
      </figcaption>
      <div
        aria-hidden="true"
        className="relative rounded-[9px] p-8 text-[16px] sm:aspect-square sm:p-0 sm:text-[calc(100cqw/38)]"
      >
        <div className={`absolute inset-0 ${notrixGlassOuterClass}`} />
        <div
          className={`absolute inset-[16px] sm:inset-[2.63%] ${notrixGlassInnerClass}`}
        />
        <div className="absolute left-[18.75%] top-[36.68%] hidden h-[31.25%] w-[65.3%] rounded-[0.75em] border border-white/80 sm:block" />

        {/* Source document */}
        <div className="absolute left-[11.68%] top-[12.83%] hidden h-[18.59%] w-[30.43%] overflow-hidden rounded-[0.5em] border border-neutral-200 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.07)] sm:block">
          <div className="flex items-center gap-[0.4em] border-b border-neutral-100 px-[0.6em] py-[0.45em]">
            <span className="size-[0.75em] rounded-[0.2em] bg-[#27B982]" />
            <span className="text-[0.625em] font-medium text-neutral-700">
              Decision log
            </span>
            <span className="ml-auto h-[0.4em] w-[1.6em] rounded-full bg-[#E6E3FA]" />
            <span className="h-[0.4em] w-[1em] rounded-full bg-[#E6E3FA]" />
          </div>
          <div className="space-y-[0.4em] px-[0.6em] py-[0.5em] text-[0.5625em] leading-tight text-neutral-500">
            <p className="text-neutral-400">Mar 04 · Pricing page copy</p>
            <p className="-mx-[0.4em] rounded-[0.3em] px-[0.4em] py-[0.2em] text-neutral-800 ring-1 ring-[#2563EB]">
              Mar 12 · Simplify account setup
            </p>
            <p className="text-neutral-400">Mar 19 · Trial length</p>
            <p className="text-neutral-400">Mar 26 · Slack-first onboarding</p>
          </div>
        </div>

        {/* Teammate question */}
        <div className="relative ml-auto w-[88%] rounded-[0.75em] bg-white p-[0.75em] shadow-[0_12px_32px_rgba(0,0,0,0.07)] sm:absolute sm:left-[37.34%] sm:top-[19.74%] sm:ml-0 sm:w-[44.9%]">
          <p className="mr-[2.25em] text-right text-[0.8125em] leading-[1.4] text-neutral-500">
            Mila Costa
          </p>
          <div className="mt-[0.35em] flex items-start gap-[0.6em]">
            <p className="flex-1 rounded-[1.625em] bg-neutral-100 px-[1em] py-[0.6em] text-[0.875em] leading-[1.36] text-neutral-800">
              <span className="font-medium text-secondary-700">@Notrix</span>{' '}
              why did we change the onboarding flow?
            </p>
            <span className="flex size-[2.67em] shrink-0 items-center justify-center rounded-full bg-secondary-100 text-[0.5625em] font-semibold text-secondary-800">
              MC
            </span>
          </div>
        </div>

        {/* Notrix answer */}
        <div className="relative mt-3 rounded-[0.75em] bg-white p-[1em] shadow-[0_12px_32px_rgba(0,0,0,0.07)] sm:absolute sm:left-[20.56%] sm:top-[38.49%] sm:mt-0 sm:w-[61.68%]">
          <p className="ml-[2.75em] text-[0.8125em] leading-[1.4] text-neutral-500">
            Notrix
          </p>
          <div className="mt-[0.4em] flex items-start gap-[0.6em]">
            <span className="relative size-[2.125em] shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-neutral-200">
              <Image
                src="/static/images/notrix-logo.png"
                alt=""
                width={1254}
                height={1254}
                className="absolute -top-[0.35em] left-1/2 size-[3.6em] max-w-none -translate-x-1/2 object-contain dark:invert"
              />
            </span>
            <div className="flex-1 rounded-[1.625em] bg-neutral-100 px-[1em] py-[0.75em]">
              <p className="text-[1.125em] leading-[1.39] text-neutral-900">
                The team changed it after the pilot revealed friction in account
                setup.
              </p>
              <p className="mt-[0.5em] flex items-center gap-[0.4em] text-[0.75em] text-neutral-500">
                <Sparkles className="size-[1.1em] text-secondary-600" />
                Decision summary · 2 sources
              </p>
            </div>
          </div>
        </div>

        {/* Cited sources */}
        <div className="relative -mt-2 ml-auto w-[80%] overflow-hidden rounded-[0.5em] border border-neutral-200 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.07)] sm:absolute sm:left-[62.17%] sm:top-[60.2%] sm:mt-0 sm:w-[29.28%]">
          <div className="flex items-center gap-[0.4em] border-b border-neutral-100 px-[0.6em] py-[0.45em]">
            <span className="size-[0.75em] rounded-[0.2em] bg-[#F5C400]" />
            <span className="text-[0.625em] font-medium text-neutral-700">
              Sources
            </span>
            <span className="ml-auto h-[0.4em] w-[1.4em] rounded-full bg-[#E6E3FA]" />
          </div>
          <ul className="space-y-[0.35em] p-[0.55em] text-[0.625em] leading-tight">
            {[
              ['1', 'Pilot retro', 'Account setup took too long'],
              ['2', '#product thread', 'Decision to simplify setup'],
            ].map(([n, title, detail]) => (
              <li
                key={n}
                className="flex items-start gap-[0.5em] rounded-[0.4em] bg-neutral-50 p-[0.45em]"
              >
                <span className="flex size-[1.4em] shrink-0 items-center justify-center rounded-full bg-secondary-50 font-semibold text-secondary-700">
                  {n}
                </span>
                <span>
                  <span className="block font-medium text-neutral-800">
                    {title}
                  </span>
                  <span className="block text-neutral-500">{detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}

export function NotrixProductPage() {
  return (
    <div className="notrix-site w-full overflow-x-clip bg-white text-neutral-950">
      <div className="mx-auto w-full max-w-screen-2xl px-3 pt-3 sm:px-5 sm:pt-6">
        <NotrixHeader />
      </div>

      <main>
        <section className="relative overflow-hidden">
          <NotrixRibbon className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[380px] w-full sm:h-[460px] lg:inset-0 lg:h-full" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-64 w-2/3 bg-[radial-gradient(ellipse_at_bottom_left,theme(colors.secondary.100),transparent_70%)] [mask-image:linear-gradient(to_bottom,black_30%,transparent)]"
          />

          <div className="relative z-10 mx-auto grid max-w-[1344px] gap-10 px-5 pb-12 pt-12 sm:gap-12 sm:px-6 sm:pt-14 md:gap-14 md:px-8 md:pt-16 lg:min-h-[620px] lg:grid-cols-2 lg:items-start lg:gap-10 lg:px-10 lg:pb-0 lg:pt-[88px] xl:min-h-[646px] xl:grid-cols-[minmax(0,600px)_608px] xl:justify-between xl:gap-16 xl:px-12 xl:pt-[120px]">
            <div className="max-w-[600px]">
              <p className={notrixEyebrowClass}>The product</p>
              <h1 className="mt-6 font-serif text-[40px] font-normal leading-[1.06] tracking-[-0.02em] text-neutral-950 sm:text-[48px] md:text-[54px] xl:text-[58px] xl:leading-[1.04]">
                <span className="block [@media(min-width:1440px)]:whitespace-nowrap">
                  Your company’s knowledge.
                </span>
                <span className="block italic text-secondary-700">Connected.</span>
              </h1>
              <p className="mt-6 max-w-[500px] text-base leading-6 tracking-[-0.01em] text-neutral-600 xl:leading-[23px]">
                Bring scattered documents, Slack conversations and decisions
                into one company memory. Your team asks in Slack and gets
                answers with the sources behind them.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <NotrixDemoTrigger className={notrixCtaClass}>
                  Book a demo
                  <ArrowRight className="size-4" aria-hidden="true" />
                </NotrixDemoTrigger>
                <a href="#how-it-works" className={notrixSecondaryCtaClass}>
                  See how it works
                </a>
              </div>
            </div>

            <ProductIllustration />
          </div>
        </section>

        <section
          id="how-it-works"
          className="relative z-10 scroll-mt-24 bg-neutral-50"
        >
          <div className="mx-auto max-w-[1376px] px-5 pb-24 pt-24 sm:px-6 md:border-x md:border-neutral-200 md:px-8 lg:px-10 xl:px-12">
            <div className="mx-auto max-w-[1248px]">
              <HowNotrixWorks />

              <p className={`${notrixEyebrowClass} mt-24`}>Why Notrix</p>
              <h2 className="mt-4 max-w-2xl font-serif text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-neutral-950 sm:text-4xl">
                One place to ask. Every answer shows its sources.
              </h2>
              <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
                {productPoints.map(({ icon: Icon, title, body }) => (
                  <div key={title} className="bg-white p-6">
                    <Icon
                      className="size-6 text-secondary-600"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <h3 className="mt-6 text-lg font-semibold tracking-[-0.01em] text-neutral-950">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">
                      {body}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-24 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
                <div>
                  <p className={notrixEyebrowClass}>About Notrix</p>
                  <h2 className="mt-4 max-w-xl font-serif text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-neutral-950 sm:text-4xl">
                    Your company’s memory, one question away.
                  </h2>
                  <div className="mt-6 space-y-4 text-base leading-7 text-neutral-600">
                    <p>
                      Every company keeps its knowledge in many places:
                      documents in Drive and Notion, decisions in Slack threads,
                      context in tickets and repositories. Notrix
                      connects the sources you approve and turns them into one
                      place to ask. Your team asks in Slack, in plain language,
                      and gets a short answer with the exact sources behind it.
                    </p>
                    <p>
                      It helps people stop interrupting each other for answers
                      that already exist, and stop trusting answers they cannot
                      check. When the evidence is not there, Notrix says so
                      instead of guessing. Over time it proposes decisions and
                      commitments worth remembering, and a person on your team
                      approves, corrects or removes them, so the knowledge stays
                      current.
                    </p>
                  </div>
                </div>
                <div className={`p-3 sm:p-4 ${notrixGlassOuterClass}`}>
                  <div className={`h-full p-6 sm:p-8 ${notrixGlassInnerClass}`}>
                    <CloudCog
                      className="size-6 text-secondary-600"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 text-xl font-semibold tracking-[-0.01em] text-neutral-950">
                      Bring your own cloud
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-neutral-600">
                      Notrix installs inside your own AWS account. Your files,
                      search index and memory stay in infrastructure you own,
                      encrypted with your own key, and AI calls use your own
                      model key. Notrix keeps only sign-in and setup records,
                      sees your installation only through a read-only role you
                      can remove, and every request it makes expires after 60
                      seconds. If you leave, you delete the installation and
                      your knowledge goes with it.
                    </p>
                  </div>
                </div>
              </div>

              <p className={`${notrixEyebrowClass} mt-24`}>Use cases</p>
              <h2 className="mt-4 max-w-2xl font-serif text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-neutral-950 sm:text-4xl">
                Where teams use it first.
              </h2>
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {useCases.map(({ team, question, body }) => (
                  <article
                    key={team}
                    className="rounded-xl border border-neutral-200 bg-white p-6"
                  >
                    <h3 className="text-lg font-semibold tracking-[-0.01em] text-neutral-950">
                      {team}
                    </h3>
                    <p className="mt-3 rounded-lg bg-secondary-50 px-3 py-2 text-sm italic text-secondary-800">
                      “{question}”
                    </p>
                    <p className="mt-3 text-sm leading-6 text-neutral-600">
                      {body}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-12 flex flex-col gap-4 rounded-xl border border-neutral-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-base text-neutral-700">
                  Start with a focused pilot: one team, one knowledge problem, a
                  defined set of sources.
                </p>
                <NotrixDemoTrigger className={`${notrixCtaClass} shrink-0`}>
                  Book a demo
                  <ArrowRight className="size-4" aria-hidden="true" />
                </NotrixDemoTrigger>
              </div>
            </div>
          </div>
        </section>
      </main>

      <NotrixFooter />
      <NotrixDemoDialog />
    </div>
  );
}
