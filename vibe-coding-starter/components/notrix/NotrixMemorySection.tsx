import { ArrowRight, BookCheck, CheckCircle2, GitMerge, History, Layers, Network, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

import { notrixWashClass } from '@/components/notrix/NotrixTheme';

const rawFacts = [
  ['Slack', 'Selected channels & team threads'],
  ['Drive', 'Docs, Sheets, Slides & PDFs'],
  ['Notion', 'Wikis, specs & runbooks'],
  ['Tickets', 'Jira, Linear & GitHub issues'],
  ['CRM', 'HubSpot, Salesforce & Zendesk'],
] as const;

const pipelineSteps = [
  {
    title: 'Links related context',
    detail: 'Connects updates about the same customer, project, or policy across tools',
    dot: 'bg-blue-400',
  },
  {
    title: 'Catches contradictions',
    detail: 'Spots when a new message or doc disagrees with an older record',
    dot: 'bg-emerald-400',
  },
  {
    title: 'Waits for an owner',
    detail: 'Holds proposed updates with their exact quote until a human approves',
    dot: 'bg-blue-400',
  },
] as const;

const memories = [
  {
    kind: 'Approved fact',
    statement: 'Official company knowledge with a direct source quote',
    evidence: 'Ready for Slack, web search, and MCP agents',
    badge: 'border border-secondary-200 bg-secondary-50 text-secondary-800',
    superseded: false,
  },
  {
    kind: 'Decision',
    statement: 'Recorded team decision with owner, date, and reason',
    evidence: 'Approved before teams or AI rely on it',
    badge: 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300',
    superseded: false,
  },
  {
    kind: 'Superseded',
    statement: 'Older version kept in history for audits',
    evidence: 'Marked outdated once a newer decision takes over',
    badge: 'border border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300',
    superseded: true,
  },
] as const;

const points = [
  [Network, 'Connects the dots', 'Updates about the same project, customer, or policy stay linked even when split across tools.'],
  [GitMerge, 'Resolves conflicts', 'When two records disagree, the newer approved decision takes priority and the old one is marked outdated.'],
  [BookCheck, 'Human in the loop', 'Nothing becomes official memory on its own. An owner reviews the quote before teams or AI rely on it.'],
  [History, 'Complete history', 'Old context is never erased. You can always see what changed, when it changed, and why.'],
] as const;

function FlowArrow() {
  return (
    <div className="flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
      <div className="relative h-8 w-0.5 overflow-hidden rounded-full bg-neutral-200 lg:h-0.5 lg:w-10">
        <span className="absolute inset-x-0 top-0 h-1/3 animate-[notrix-dream-flow_1.8s_ease-in-out_infinite] bg-[linear-gradient(180deg,transparent,#3b82f6,transparent)] motion-reduce:hidden lg:inset-y-0 lg:left-0 lg:h-auto lg:w-1/3 lg:animate-[notrix-line-flow_1.8s_ease-in-out_infinite] lg:bg-[linear-gradient(90deg,transparent,#3b82f6,transparent)]" />
      </div>
    </div>
  );
}

function StageLabel({ number, label }: { number: string; label: string }) {
  return (
    <p className="flex items-center gap-2 text-xs font-medium text-neutral-500">
      <span className="font-mono font-semibold tabular-nums text-secondary-700">{number}</span>
      {label}
    </p>
  );
}

export function NotrixMemorySection() {
  return (
    <section
      id="memory"
      aria-labelledby="memory-title"
      className={`scroll-mt-24 px-5 py-20 sm:px-6 sm:py-24 ${notrixWashClass}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-secondary-700">
            <Layers className="size-3.5" aria-hidden="true" /> How memory stays current
          </p>
          <h2
            id="memory-title"
            className="mt-4 font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-5xl"
          >
            Your team works in messy tools. Notrix keeps the truth clean.
          </h2>
          <p className="mt-5 text-base leading-7 text-neutral-600 sm:text-lg">
            Nobody has time to keep an internal wiki up to date by hand. As your
            team messages in Slack, closes tickets, and edits documents, Notrix
            connects the updates in the background, catches contradictions, and
            asks an owner to approve what becomes official.
          </p>
        </div>

        {/* One framed panel: header bar, the three stages, then what consolidation guarantees. */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm shadow-neutral-200/60">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4 sm:px-7">
            <h3 className="flex items-center gap-2 text-base font-semibold text-primary-950 sm:text-lg">
              <span className="size-2 rounded-full bg-secondary-500" aria-hidden="true" />
              From everyday work to approved company memory
            </h3>
            <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wide text-neutral-600">
              Runs automatically in your AWS
            </span>
          </div>

          <div className="grid items-stretch gap-2 p-5 sm:p-7 lg:grid-cols-[1fr_auto_1.05fr_auto_1.1fr] lg:gap-3">
            {/* 1. Raw signals */}
            <div className="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <StageLabel number="01" label="Everyday updates" />
              <ul className="mt-4 space-y-2">
                {rawFacts.map(([where, text]) => (
                  <li
                    key={text}
                    className="flex items-center gap-2.5 rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm"
                  >
                    <span className="shrink-0 rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-neutral-600">
                      {where}
                    </span>
                    <span className="truncate text-neutral-800">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <FlowArrow />

            {/* 2. Reconciliation engine */}
            <div className="notrix-light relative flex flex-col justify-between overflow-hidden rounded-2xl border border-blue-400/20 bg-[linear-gradient(155deg,#0B1221,#172554_60%,#1E3A8A)] p-5 text-white">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-300">
                    02 · Review &amp; reconcile
                  </span>
                  <span className="rounded border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[10px] text-blue-100">
                    IN YOUR AWS
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {pipelineSteps.map((step) => (
                    <div
                      key={step.title}
                      className="rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`size-1.5 shrink-0 rounded-full ${step.dot}`} aria-hidden="true" />
                        <p className="text-xs font-semibold text-white">{step.title}</p>
                      </div>
                      <p className="mt-1 text-[11px] leading-4 text-blue-100/80">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 font-mono text-[10.5px] text-blue-200/90">
                <span className="size-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" aria-hidden="true" />
                <span>Nothing overwritten silently · Full history kept</span>
              </div>
            </div>

            <FlowArrow />

            {/* 3. Governed memories */}
            <div className="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <StageLabel number="03" label="Ready for people & AI" />
              <ul className="mt-4 space-y-2.5">
                {memories.map((item) => (
                  <li key={item.statement} className="rounded-xl border border-neutral-200 bg-white p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${item.badge}`}>
                        {item.kind}
                      </span>
                      {!item.superseded && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-500">
                          <CheckCircle2 className="size-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          Verified
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-2 text-sm font-medium ${
                        item.superseded
                          ? 'text-neutral-500 line-through decoration-neutral-400'
                          : 'text-primary-950'
                      }`}
                    >
                      {item.statement}
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">{item.evidence}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid border-t border-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {points.map(([Icon, title, body], index) => (
              <article
                key={title}
                className={`p-5 sm:p-6 ${index > 0 ? 'border-t border-neutral-200 sm:border-t-0' : ''} ${index % 2 === 1 ? 'sm:border-l' : ''} ${index >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${index === 2 ? 'lg:border-l' : ''} border-neutral-200`}
              >
                <Icon className="size-5 text-secondary-700" aria-hidden="true" />
                <h4 className="mt-3 font-semibold text-primary-950">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{body}</p>
              </article>
            ))}
          </div>
        </div>

        <Link
          href="/how-it-works"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary-950 underline decoration-secondary-300 underline-offset-4 hover:decoration-secondary-600"
        >
          See how Notrix works <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
