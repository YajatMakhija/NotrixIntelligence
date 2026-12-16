'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Search,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import {
  SiGoogledrive,
  SiGoogledriveHex,
} from '@icons-pack/react-simple-icons';
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from '@/components/shared/ui/tabs';
import { capabilities, companyRecords } from '@/data/notrix/capabilities';
import { notrixWashClass } from '@/components/notrix/NotrixTheme';

type RecordId = (typeof companyRecords)[number]['id'];
type CapabilityId = (typeof capabilities)[number]['id'];

const EASE = [0.22, 1, 0.36, 1] as const;
const CYCLE_MS = 7500;
const FIND_QUERY = 'customer data retention policy';
const BEST_MATCH: RecordId = 'agreement';

function SourceIcon({ discussion = false }: { discussion?: boolean }) {
  return discussion ? (
    <Image
      src="/static/images/integrations/slack.svg"
      alt="Slack"
      width={20}
      height={20}
      className="size-5 shrink-0"
    />
  ) : (
    <SiGoogledrive
      color={SiGoogledriveHex}
      className="size-5 shrink-0"
      aria-label="Google Drive"
    />
  );
}

// Start pre-populated on SSR, auto-play once when scrolled into view, and replay on demand.
function useFindSequence(count: number, inView: boolean, reduce: boolean | null) {
  const ref = useRef<HTMLDivElement>(null);
  const autoPlayedRef = useRef(false);
  const [run, setRun] = useState(0);
  const [typed, setTyped] = useState(FIND_QUERY.length);
  const [shown, setShown] = useState(count);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (inView && !autoPlayedRef.current && !reduce) {
      autoPlayedRef.current = true;
      setRun(1);
    }
  }, [inView, reduce]);

  useEffect(() => {
    if (run === 0) {
      setTyped(FIND_QUERY.length);
      setShown(count);
      setDone(true);
      return;
    }
    if (reduce || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(FIND_QUERY.length);
      setShown(count);
      setDone(true);
      return;
    }
    setTyped(0);
    setShown(0);
    setDone(false);
    const timers: number[] = [];
    const typeEnd = 160 + FIND_QUERY.length * 32;
    for (let i = 1; i <= FIND_QUERY.length; i += 1) {
      timers.push(window.setTimeout(() => setTyped(i), 160 + i * 32));
    }
    for (let i = 1; i <= count; i += 1) {
      timers.push(window.setTimeout(() => setShown(i), typeEnd + 380 + i * 260));
    }
    timers.push(window.setTimeout(() => setDone(true), typeEnd + 380 + count * 260 + 280));
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [count, reduce, run]);

  return { ref, typed, shown, done, replay: () => setRun((value) => value + 1) };
}

function FindView({
  onOpen,
  inView,
  onInteract,
}: {
  onOpen: (id: RecordId) => void;
  inView: boolean;
  onInteract: () => void;
}) {
  const reduce = useReducedMotion();
  const { ref, typed, shown, done, replay } = useFindSequence(
    companyRecords.length,
    inView,
    reduce,
  );
  const typing = typed < FIND_QUERY.length;
  // Ranked like a real result list: the approved record first.
  const ranked = [...companyRecords].sort(
    (a, b) => Number(b.id === BEST_MATCH) - Number(a.id === BEST_MATCH),
  );
  const searching = !typing && shown === 0;

  return (
    <div ref={ref} className="flex flex-1 flex-col p-5 sm:p-7">
      <div className="relative flex items-center gap-3 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-700">
        <Search className="size-4 shrink-0 text-neutral-500" aria-hidden="true" />
        <span aria-label={FIND_QUERY}>
          <span aria-hidden="true">{FIND_QUERY.slice(0, typed)}</span>
          {typing && (
            <span
              aria-hidden="true"
              className="ml-px inline-block h-4 w-px translate-y-0.5 bg-primary-950 animate-[notrix-caret_1s_steps(1)_infinite]"
            />
          )}
        </span>
        {searching && (
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden"
          >
            <span className="absolute inset-y-0 left-0 w-2/5 animate-[notrix-sweep_0.9s_ease-in-out_infinite] bg-[linear-gradient(90deg,transparent,#1D4ED8,transparent)]" />
          </span>
        )}
      </div>

      <div className="mb-2 mt-5 flex items-center justify-between text-xs text-neutral-500" aria-live="polite">
        <span>
          {searching
            ? 'Searching your connected tools…'
            : shown === 0
              ? 'Connected workspace sources'
              : done
                ? 'Best match first: the approved policy'
                : 'Finding related records…'}
        </span>
        <span className="tabular-nums">
          {shown} of {companyRecords.length} records · Permissions checked
        </span>
      </div>

      <ul className="mt-2 space-y-3">
        {ranked.map((entry, index) => {
          const visible = index < shown;
          const best = done && entry.id === BEST_MATCH;
          return (
            <motion.li
              key={entry.id}
              initial={false}
              animate={
                visible
                  ? { opacity: 1, y: 0, scale: best ? 1 : 1 }
                  : { opacity: 0, y: 10, scale: 0.99 }
              }
              transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
              className={visible ? '' : 'pointer-events-none'}
            >
              <button
                type="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => {
                  onInteract();
                  onOpen(entry.id);
                }}
                className={`group flex w-full gap-3 rounded-2xl border p-4 text-left transition-colors duration-300 hover:border-secondary-200 hover:bg-secondary-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-600 ${
                  best
                    ? 'border-secondary-300 bg-secondary-50/60 ring-1 ring-secondary-200'
                    : 'border-neutral-200'
                }`}
              >
                <span className="mt-1">
                  <SourceIcon discussion={entry.id === 'discussion'} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-sm font-medium text-primary-950 group-hover:text-secondary-700">
                      {entry.title}
                    </span>
                    {best ? (
                      <motion.span
                        initial={reduce ? false : { scale: 0.88, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="shrink-0 rounded-full bg-secondary-700 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white notrix-light"
                      >
                        Best match
                      </motion.span>
                    ) : (
                      <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-neutral-400" aria-hidden="true" />
                    )}
                  </span>
                  <span className="mt-1 block text-xs text-neutral-500">
                    {entry.source} · {entry.date}
                  </span>
                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                      entry.id === 'agreement'
                        ? 'bg-secondary-50 text-secondary-800'
                        : 'bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    {entry.status}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-neutral-600">
                    {entry.excerpt}
                  </span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <p className="text-xs leading-relaxed text-neutral-500">
          Click any result to inspect its original source.
        </p>
        {done && (
          <button
            type="button"
            onClick={() => {
              onInteract();
              replay();
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm text-xs font-medium text-neutral-600 hover:text-primary-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-600"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" /> Replay
          </button>
        )}
      </div>
    </div>
  );
}

function CapabilityView({
  view,
  recordId,
  inView,
  onOpen,
  onInteract,
}: {
  view: CapabilityId;
  recordId: RecordId;
  inView: boolean;
  onOpen: (id: RecordId) => void;
  onInteract: () => void;
}) {
  const reduce = useReducedMotion();
  const record =
    companyRecords.find((entry) => entry.id === recordId) ?? companyRecords[2];

  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-5 py-4 sm:px-7">
        <span className="flex items-center gap-2 text-sm font-medium text-primary-950">
          <span
            className="size-2 rounded-full bg-secondary-500 motion-safe:animate-pulse"
            aria-hidden="true"
          />
          Notrix
        </span>
        <span className="rounded-full bg-neutral-100 px-2.5 py-1 font-mono text-[11px] text-neutral-600">
          Live workspace view
        </span>
      </div>

      {view === 'find' && (
        <FindView onOpen={onOpen} inView={inView} onInteract={onInteract} />
      )}

      {view === 'history' && (
        <div className="flex flex-1 flex-col p-5 sm:p-7">
          <div>
            <h4 className="font-serif text-xl font-normal tracking-[-0.01em] text-primary-950">
              How an answer becomes official.
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Drafts, chat threads, and approved policies stay separate so your team always knows what is current.
            </p>
          </div>
          <ol className="relative mt-6">
            {companyRecords.map((entry, index) => (
              <motion.li
                key={entry.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.08 + index * 0.14, ease: EASE }}
                className="relative flex gap-4 pb-6 last:pb-0"
              >
                {index < 2 && (
                  <motion.span
                    initial={reduce ? false : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.45, delay: 0.14 + index * 0.14, ease: EASE }}
                    style={{ originY: 0 }}
                    className="absolute bottom-0 left-3 top-6 w-px bg-neutral-200"
                    aria-hidden="true"
                  />
                )}
                <motion.span
                  initial={reduce ? false : index === 2 ? { scale: 0.75 } : false}
                  animate={index === 2 ? { scale: 1 } : undefined}
                  transition={index === 2 ? { type: 'spring', stiffness: 360, damping: 20, delay: 0.36 } : undefined}
                  className={`relative mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border ${
                    index === 2
                      ? 'border-secondary-200 bg-secondary-50 text-secondary-700'
                      : 'border-neutral-200 bg-white text-neutral-500'
                  }`}
                  aria-hidden="true"
                >
                  {index === 2 ? (
                    <Check className="size-3.5" />
                  ) : index === 1 ? (
                    <MessageSquare className="size-3" />
                  ) : (
                    <FileText className="size-3" />
                  )}
                </motion.span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-sm font-medium ${index === 2 ? 'text-secondary-700' : 'text-primary-950'}`}
                    >
                      {entry.status}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {entry.date}
                    </span>
                  </div>
                  <p className="mt-2 text-2xl font-medium tabular-nums tracking-tight text-primary-950">
                    {entry.amount}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                    {index === 0
                      ? 'Indexed privately inside your AWS account with original file permissions attached.'
                      : index === 1
                        ? 'Picked up from team conversations and held until an owner confirms it.'
                        : 'Approved by an owner, versioned, and linked directly to its exact source passage.'}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.45, ease: EASE }}
            className="mt-5 rounded-xl bg-neutral-50 p-4 text-sm leading-relaxed text-neutral-600"
          >
            Casual discussions never silently overwrite an approved record. Every past revision stays available to inspect.
          </motion.p>
          <button
            type="button"
            onClick={() => {
              onInteract();
              onOpen('agreement');
            }}
            className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-sm text-sm font-medium text-secondary-700 hover:text-secondary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-600"
          >
            Check the supporting source
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {view === 'evidence' && (
        <div className="flex flex-1 flex-col p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <SourceIcon discussion={record.id === 'discussion'} />
            <div>
              <h4 className="text-base font-medium text-primary-950">
                {record.title}
              </h4>
              <p className="mt-1 text-xs text-neutral-500">
                {record.source} · {record.date} · {record.status}
              </p>
            </div>
          </div>
          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.06, ease: EASE }}
            className="mt-5 grid gap-4 rounded-xl bg-neutral-50 p-4 sm:grid-cols-3"
          >
            <div>
              <dt className="text-xs text-neutral-500">Source</dt>
              <dd className="mt-1 text-sm font-medium text-primary-950">
                {record.source}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-neutral-500">Recorded</dt>
              <dd className="mt-1 text-sm font-medium text-primary-950">
                {record.date}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-neutral-500">Decision status</dt>
              <dd className="mt-1 text-sm font-medium text-primary-950">
                {record.status}
              </dd>
            </div>
          </motion.dl>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.14, ease: EASE }}
            className="mt-6 border-t border-neutral-200 pt-6"
          >
            <p className="text-xs font-medium text-neutral-500">
              Supporting passage
            </p>
            <h5 className="mt-4 text-sm font-medium text-primary-950">
              {record.heading}
            </h5>
            <blockquote className="relative mt-4 overflow-hidden rounded-xl bg-secondary-50 p-5 text-lg leading-relaxed text-primary-950">
              <motion.span
                aria-hidden="true"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
                style={{ originX: 0 }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-secondary-600"
              />
              <mark className="bg-secondary-100 text-primary-950 decoration-clone">
                {record.excerpt}
              </mark>
            </blockquote>
            <p className="mt-5 text-sm leading-relaxed text-neutral-600">
              {record.detail}
            </p>
          </motion.div>
          <p className="mt-auto pt-6 text-xs leading-relaxed text-neutral-500">
            Evidence stays attached to its source and original context.
          </p>
        </div>
      )}
    </div>
  );
}

export function NotrixCapabilitiesSection() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState<CapabilityId>('find');
  const [auto, setAuto] = useState(true);
  const [recordId, setRecordId] = useState<RecordId>('agreement');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || !auto || reduce) return;
    const ids: CapabilityId[] = ['find', 'history', 'evidence'];
    const currentIndex = ids.indexOf(active);
    const timer = window.setTimeout(() => {
      setActive(ids[(currentIndex + 1) % ids.length]);
    }, CYCLE_MS);
    return () => window.clearTimeout(timer);
  }, [active, auto, inView, reduce]);

  function openRecord(id: RecordId) {
    setRecordId(id);
    setActive('evidence');
  }

  const activeIndex = capabilities.findIndex((c) => c.id === active);
  const currentCapability = capabilities[activeIndex] ?? capabilities[0];

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="scroll-mt-24 bg-white/85 px-5 py-14 text-primary-950 selection:bg-secondary-100 sm:px-8 lg:py-20"
    >
      <style>{`
        @keyframes notrix-cap-bar {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .notrix-cap-bar {
          animation: notrix-cap-bar ${CYCLE_MS}ms linear forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .notrix-cap-bar { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-7xl border-t border-neutral-200 pt-12 lg:pt-16">
        <header className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2
            id="capabilities-title"
            className="font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-5xl"
          >
            Stop digging through Slack and old docs for the right answer.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-neutral-600">
            Most company knowledge gets buried in chat threads, stale drafts, and
            tools people forget to check. Notrix brings it together so anyone on
            your team, or any AI agent, finds the current answer and the proof
            behind it.
          </p>
        </header>

        <Tabs
          value={active}
          onValueChange={(value) => {
            setAuto(false);
            setActive(value as CapabilityId);
          }}
          className="mt-9 lg:mt-12"
        >
          <TabsList
            aria-label="Notrix capabilities"
            className="grid h-auto grid-cols-3 gap-2 rounded-none bg-transparent p-0 sm:gap-4"
          >
            {capabilities.map((capability, index) => {
              const isActive = capability.id === active;
              return (
                <TabsTrigger
                  key={capability.id}
                  value={capability.id}
                  className="group relative flex min-h-16 items-center justify-start gap-3 overflow-hidden whitespace-normal rounded-2xl border border-neutral-200 bg-white/70 px-3 py-3 text-left text-sm font-medium text-neutral-600 backdrop-blur transition-colors hover:bg-neutral-50 data-[state=active]:border-secondary-200 data-[state=active]:bg-secondary-50 data-[state=active]:text-secondary-800 data-[state=active]:shadow-none focus-visible:ring-secondary-600 sm:px-5 sm:text-base"
                >
                  <span className="hidden text-xs tabular-nums text-neutral-400 group-data-[state=active]:text-secondary-700 sm:block">
                    0{index + 1}
                  </span>
                  <span>{capability.label}</span>
                  <ArrowRight
                    className="ml-auto hidden size-4 shrink-0 text-neutral-400 transition-transform group-data-[state=active]:translate-x-0.5 group-data-[state=active]:text-secondary-700 sm:block"
                    aria-hidden="true"
                  />
                  {isActive && auto && inView && !reduce && (
                    <span
                      key={`${active}-${auto}`}
                      aria-hidden="true"
                      className="notrix-cap-bar pointer-events-none absolute inset-x-4 bottom-0 h-0.5 origin-left rounded-full bg-secondary-600"
                    />
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <div
            role="tabpanel"
            aria-label={currentCapability.label}
            className={`mt-7 rounded-3xl p-4 ring-1 ring-secondary-100 sm:p-7 lg:mt-6 lg:p-8 ${notrixWashClass}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="grid items-start gap-7 lg:grid-cols-5 lg:gap-10"
              >
                <div className="py-2 lg:col-span-2 lg:py-5">
                  <p className="text-xs font-medium text-neutral-500">
                    {activeIndex === 0
                      ? 'Step 1 · Search across your tools'
                      : activeIndex === 1
                        ? 'Step 2 · Track decisions over time'
                        : 'Step 3 · Trust every answer'}
                  </p>
                  <h3 className="mt-4 max-w-md font-serif text-balance text-2xl font-normal leading-[1.15] tracking-[-0.015em] sm:text-[32px]">
                    {currentCapability.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-neutral-600 sm:text-base">
                    {currentCapability.description}
                  </p>
                  <div className="mt-7 border-t border-neutral-200 pt-5">
                    <p className="text-xs font-medium text-neutral-500">
                      What happens behind the scenes
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-700">
                      {activeIndex === 0
                        ? 'Click any result on the right to see how Notrix ranks approved decisions above drafts and chat threads.'
                        : activeIndex === 1
                          ? 'Every update moves through clear review stages, and older versions stay recorded for reference.'
                          : 'Before showing an answer, Notrix checks that the source still exists and the reader still has access.'}
                    </p>
                    <dl className="mt-5 divide-y divide-neutral-200">
                      {currentCapability.facts.map(([label, value]) => (
                        <div
                          key={label}
                          className="grid gap-1 py-3 sm:grid-cols-3 sm:gap-4"
                        >
                          <dt className="text-xs leading-6 text-neutral-500">
                            {label}
                          </dt>
                          <dd className="text-sm leading-6 text-neutral-700 sm:col-span-2">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
                <div className="min-w-0 lg:col-span-3">
                  <CapabilityView
                    view={currentCapability.id}
                    recordId={recordId}
                    inView={inView}
                    onOpen={openRecord}
                    onInteract={() => setAuto(false)}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/product"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-neutral-700 underline decoration-secondary-300 underline-offset-8 hover:text-primary-950 hover:decoration-secondary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-600 focus-visible:ring-offset-4"
          >
            Explore the product
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
