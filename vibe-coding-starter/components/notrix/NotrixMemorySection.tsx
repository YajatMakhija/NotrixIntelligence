import { ArrowRight, BookCheck, CheckCircle2, GitMerge, History, Layers, Network, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

import { notrixWashClass } from '@/components/notrix/NotrixTheme';

const rawFacts = [
  ['Slack', 'Selected public channels & threads'],
  ['Drive', 'Docs, Sheets, Slides & PDFs'],
  ['Notion', 'Shared wiki pages & databases'],
  ['Issues', 'Jira, Linear & GitHub discussions'],
  ['CRM', 'HubSpot, Salesforce & Zendesk records'],
] as const;

const pipelineSteps = [
  {
    title: 'Entity & topic linking',
    detail: 'Connects related passages across chat, docs, tickets, and CRM records',
    dot: 'bg-blue-400',
  },
  {
    title: 'Conflict & staleness detection',
    detail: 'Flags contradictions and notifies owners when an underlying source changes',
    dot: 'bg-emerald-400',
  },
  {
    title: 'Evidence & owner gate',
    detail: 'Every proposed memory carries its verbatim quote and waits for human approval',
    dot: 'bg-blue-400',
  },
] as const;

const memories = [
  {
    kind: 'Approved fact',
    statement: 'Verified operational knowledge with exact source quote',
    evidence: 'Stored in customer RDS + pgvector · KMS encrypted',
    badge: 'border border-secondary-200 bg-secondary-50 text-secondary-800',
    superseded: false,
  },
  {
    kind: 'Decision',
    statement: 'Recorded team decision with owner, date, and rationale',
    evidence: 'Reviewed & approved before agents rely on it',
    badge: 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300',
    superseded: false,
  },
  {
    kind: 'Superseded',
    statement: 'Prior revision preserved in append-only audit history',
    evidence: 'Retired when a newer approved record takes precedence',
    badge: 'border border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300',
    superseded: true,
  },
] as const;

const points = [
  [Network, 'Connects', 'Facts about the same customer, project or decision are linked, even across tools.'],
  [GitMerge, 'Reconciles', 'When facts disagree, the newer approved record wins and the older one is marked superseded.'],
  [BookCheck, 'Stays accountable', 'Every memory keeps its evidence, and an owner approves it before agents rely on it.'],
  [History, 'Keeps history', 'Nothing is silently overwritten. You can see what changed, when and why.'],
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
            <Layers className="size-3.5" aria-hidden="true" /> Memory consolidation
          </p>
          <h2
            id="memory-title"
            className="mt-4 text-balance text-3xl font-semibold tracking-[-0.015em] text-primary-950 sm:text-5xl"
          >
            Raw facts in. Governed memory out.
          </h2>
          <p className="mt-5 text-base leading-7 text-neutral-600 sm:text-lg">
            Every document, ticket, and Slack thread holds facts. In the
            background, Notrix links related signals across tools, reconciles
            contradictions, retires superseded claims, and turns verified records
            into durable company memory.
          </p>
        </div>

        {/* One framed panel: header bar, the three stages, then what consolidation guarantees. */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm shadow-neutral-200/60">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-5 py-4 sm:px-7">
            <h3 className="flex items-center gap-2 text-base font-semibold text-primary-950 sm:text-lg">
              <span className="size-2 rounded-full bg-secondary-500" aria-hidden="true" />
              How Notrix reconciles company memory
            </h3>
            <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wide text-neutral-600">
              AWS VPC · Automated
            </span>
          </div>

          <div className="grid items-stretch gap-2 p-5 sm:p-7 lg:grid-cols-[1fr_auto_1.05fr_auto_1.1fr] lg:gap-3">
            {/* 1. Raw signals */}
            <div className="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <StageLabel number="01" label="Raw signals, as they arrive" />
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
                    02 · Reconciliation
                  </span>
                  <span className="rounded border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[10px] text-blue-100">
                    IN YOUR VPC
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
                <span>Append-only · Zero silent overwrites</span>
              </div>
            </div>

            <FlowArrow />

            {/* 3. Governed memories */}
            <div className="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <StageLabel number="03" label="Governed memory, with evidence" />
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
