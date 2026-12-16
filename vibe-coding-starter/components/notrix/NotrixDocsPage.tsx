'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AlignLeft,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Cloud,
  Copy,
  CreditCard,
  FileText,
  GitBranch,
  Hash,
  HelpCircle,
  Info,
  KeyRound,
  Layers,
  Lightbulb,
  Lock,
  Menu,
  MessageSquare,
  Plug,
  Rocket,
  Search,
  Settings2,
  ShieldCheck,
  Terminal,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react';

import { useDrawer } from '@/components/notrix/NotrixHeader';
import {
  notrixEyebrowClass,
  notrixWashClass,
} from '@/components/notrix/NotrixTheme';
import { NotrixThemePicker } from '@/components/notrix/NotrixThemePicker';
import {
  notrixDocGroups,
  notrixDocHref,
  notrixDocPages,
  notrixDocSectionId,
  type NotrixDocPage,
  type NotrixDocSection,
} from '@/data/notrix/docs';
import { notrixDocMarkdown } from '@/data/notrix/docs-markdown';
import { notrixCalendlyUrl } from '@/data/notrix/landing';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500';

const pageIcons: Record<string, typeof BookOpen> = {
  introduction: BookOpen,
  setup: Rocket,
  prerequisites: FileText,
  install: Cloud,
  'asking-questions': MessageSquare,
  slack: MessageSquare,
  knowledge: Layers,
  memory: GitBranch,
  'correcting-knowledge': Check,
  reports: FileText,
  'ai-tools': Terminal,
  'connect-slack': Plug,
  connectors: Plug,
  'how-notrix-answers': Search,
  'bring-your-own-cloud': Cloud,
  'trust-and-security': ShieldCheck,
  permissions: KeyRound,
  'deleting-data': Trash2,
  support: Settings2,
  billing: CreditCard,
  leaving: Lock,
  faq: HelpCircle,
};

const sectionText = (section: NotrixDocSection) =>
  [
    section.title,
    ...(section.paragraphs ?? []),
    ...(section.steps ?? []),
    ...(section.bullets ?? []),
    ...(section.points ?? []).map((point) => `${point.title} ${point.text}`),
    section.closing ?? '',
    ...(section.tabs ?? []).flatMap((tab) => [tab.label, ...tab.asks]),
    section.callout?.text ?? '',
    section.note ?? '',
  ].join(' ');

function findDocMatches(term: string) {
  const clean = term.trim().toLowerCase();
  if (!clean) return [];
  return notrixDocPages.flatMap((page) =>
    page.sections
      .filter((section) =>
        `${page.title} ${sectionText(section)}`.toLowerCase().includes(clean),
      )
      .map((section) => ({ page, section })),
  );
}

function DocsSearch({
  onNavigate,
  shortcut,
}: {
  onNavigate?: () => void;
  shortcut?: boolean;
}) {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!shortcut) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shortcut]);

  const results = findDocMatches(query);

  return (
    <div className="relative w-full">
      <label className="relative block">
        <span className="sr-only">Search documentation</span>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-500"
          aria-hidden="true"
        />
        <input
          ref={input}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => event.key === 'Escape' && setQuery('')}
          placeholder="Search..."
          className={`h-9 w-full rounded-lg border border-neutral-200 bg-neutral-50 pl-9 pr-14 text-[13px] text-neutral-950 placeholder:text-neutral-500 hover:border-secondary-300 focus-visible:border-secondary-400 ${focusRing}`}
        />
        {shortcut && (
          <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium text-neutral-500">
            Ctrl K
          </kbd>
        )}
      </label>
      {query.trim() && (
        <div className="absolute inset-x-0 top-11 z-50 max-h-96 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-1.5 shadow-2xl shadow-black/20">
          {results.length === 0 ? (
            <p className="px-3 py-2 text-sm text-neutral-500">
              No results for “{query}”.
            </p>
          ) : (
            results.slice(0, 8).map(({ page, section }) => (
              <Link
                key={`${page.slug}-${section.title}`}
                href={`${notrixDocHref(page)}#${notrixDocSectionId(section.title)}`}
                onClick={() => {
                  setQuery('');
                  onNavigate?.();
                }}
                className={`flex items-start gap-3 rounded-lg px-3 py-2 hover:bg-neutral-100 ${focusRing}`}
              >
                <FileText className="mt-0.5 size-4 shrink-0 text-neutral-400" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-medium text-neutral-950">
                    {section.title}
                  </span>
                  <span className="block text-xs text-neutral-500">{page.title}</span>
                </span>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// Flat Mintlify-style left sidebar with per-page icons and subtle pill active states.
function DocsNav({
  current,
  onNavigate,
}: {
  current: NotrixDocPage;
  onNavigate?: () => void;
}) {
  return (
    <div className="divide-y divide-neutral-200">
      {notrixDocGroups.map((group, groupIndex) => (
        <div key={group.title} className={groupIndex === 0 ? 'pb-5' : 'py-5'}>
          <p className="px-2.5 pb-2 text-xs font-semibold text-primary-950">
            {group.title}
          </p>
          <ul className="space-y-0.5">
            {group.pages.map((page) => {
              const active = page.slug === current.slug;
              const Icon = pageIcons[page.slug] ?? FileText;
              return (
                <li key={page.slug}>
                  <Link
                    href={notrixDocHref(page)}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] leading-5 transition-colors ${focusRing} ${
                      active
                        ? 'bg-secondary-50 font-medium text-secondary-800 ring-1 ring-inset ring-secondary-200'
                        : 'text-neutral-600 hover:bg-neutral-50 hover:text-primary-950'
                    }`}
                  >
                    <Icon
                      className={`size-3.5 shrink-0 ${active ? 'text-secondary-700' : 'text-neutral-400'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{page.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function DocsTabs({ tabs }: { tabs: NonNullable<NotrixDocSection['tabs']> }) {
  const [open, setOpen] = useState(0);
  const tab = tabs[open];
  const move = (event: React.KeyboardEvent, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = (index + step + tabs.length) % tabs.length;
    setOpen(next);
    (event.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200">
      <div role="tablist" className="flex flex-wrap gap-x-1 border-b border-neutral-200 bg-neutral-50 px-2">
        {tabs.map((item, index) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            id={`tab-${index}`}
            aria-selected={index === open}
            aria-controls="tab-panel"
            tabIndex={index === open ? 0 : -1}
            onClick={() => setOpen(index)}
            onKeyDown={(event) => move(event, index)}
            className={`-mb-px border-b-2 px-3 py-3 text-sm font-medium ${focusRing} ${
              index === open
                ? 'border-secondary-600 text-secondary-700'
                : 'border-transparent text-neutral-500 hover:text-primary-950'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="tab-panel" aria-labelledby={`tab-${open}`} className="p-5">
        <ul className="space-y-2.5">
          {tab.asks.map((ask) => (
            <li key={ask} className="flex gap-3">
              <MessageSquare className="mt-1.5 size-4 shrink-0 text-neutral-400" aria-hidden="true" />
              {ask}
            </li>
          ))}
        </ul>
        {tab.see && (
          <p className="mt-4 border-t border-neutral-200 pt-4 text-[15px] text-neutral-600">
            {tab.see}
          </p>
        )}
      </div>
    </div>
  );
}

const calloutStyles = {
  caution: {
    Icon: TriangleAlert,
    box: 'border-amber-300/70 bg-amber-50 dark:border-amber-400/30 dark:bg-amber-400/10',
    icon: 'text-amber-600 dark:text-amber-400',
  },
  tip: {
    Icon: Lightbulb,
    box: 'border-emerald-300/70 bg-emerald-50 dark:border-emerald-400/30 dark:bg-emerald-400/10',
    icon: 'text-emerald-600 dark:text-emerald-400',
  },
  note: {
    Icon: Info,
    box: 'border-secondary-200 bg-secondary-50/60',
    icon: 'text-secondary-600',
  },
};

function Callout({
  tone,
  title,
  text,
}: {
  tone: keyof typeof calloutStyles;
  title: string;
  text: string;
}) {
  const style = calloutStyles[tone];
  return (
    <div className={`flex gap-3 rounded-xl border px-4 py-3.5 ${style.box}`}>
      <style.Icon className={`mt-1 size-4 shrink-0 ${style.icon}`} aria-hidden="true" />
      <div className="text-[15px] leading-7 text-neutral-700">
        <p className="font-semibold text-neutral-950">{title}</p>
        <p>{text}</p>
      </div>
    </div>
  );
}

// Split "Copy page ▾" button matching Mintlify / Supermemory header action.
function CopyPageMenu({ page }: { page: NotrixDocPage }) {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(notrixDocMarkdown(page));
      setCopied(true);
      setMenuOpen(false);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setMenuOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative inline-flex shrink-0">
      <button
        type="button"
        onClick={copy}
        className={`inline-flex h-8 items-center gap-1.5 rounded-l-lg border border-neutral-200 bg-neutral-50 px-3 text-[13px] font-medium text-neutral-700 hover:border-secondary-300 hover:bg-secondary-50/40 hover:text-primary-950 ${focusRing}`}
      >
        {copied ? (
          <Check className="size-3.5 text-secondary-700" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
        <span>{copied ? 'Copied' : 'Copy page'}</span>
      </button>
      <button
        type="button"
        aria-label="More page export options"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
        className={`-ml-px inline-flex h-8 items-center justify-center rounded-r-lg border border-neutral-200 bg-neutral-50 px-2 text-neutral-600 hover:border-secondary-300 hover:bg-secondary-50/40 hover:text-primary-950 ${focusRing}`}
      >
        <ChevronDown className="size-3.5" aria-hidden="true" />
      </button>
      {menuOpen && (
        <div className="absolute right-0 top-10 z-40 w-52 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-xl shadow-black/20">
          <button
            type="button"
            onClick={copy}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
          >
            <Copy className="size-3.5 text-neutral-400" aria-hidden="true" />
            Copy page as Markdown
          </button>
          <a
            href={`/${page.slug}.md`}
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
          >
            <FileText className="size-3.5 text-neutral-400" aria-hidden="true" />
            View as Markdown
          </a>
        </div>
      )}
    </div>
  );
}

// 2x2 visual building-block cards matching the Supermemory intro grid.
function DocsBuildingBlocks() {
  const resolveHref = (slug: string) => {
    const target = notrixDocPages.find((p) => p.slug === slug);
    return target ? notrixDocHref(target) : '/';
  };

  return (
    <div className="mt-8">
      <p className="text-[15px] text-neutral-600">
        These are the core building blocks Notrix ships with:
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {/* 1. Memory & reconciliation */}
        <Link
          href={resolveHref('memory')}
          className={`group overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 transition-colors hover:border-secondary-300 ${focusRing}`}
        >
          <div className="notrix-light relative flex h-44 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_28%_28%,#3157e8_0%,#172554_55%,#0B1221_100%)] p-4">
            <div
              className="pointer-events-none absolute -right-6 -top-6 size-32 rounded-full bg-blue-400/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative flex w-full max-w-[230px] flex-col items-center gap-2">
              <span className="rounded-lg border border-white/10 bg-[#141923]/90 px-3 py-1 text-[11px] text-slate-400 line-through">
                Superseded revision
              </span>
              <div className="flex w-full items-center justify-between gap-2 rounded-lg border border-blue-400/30 bg-[#0d1322]/95 px-3 py-2 shadow-lg">
                <span className="flex items-center gap-1.5 text-xs font-medium text-white">
                  <Check className="size-3.5 text-blue-400" aria-hidden="true" />
                  Approved memory
                </span>
                <span className="rounded bg-blue-500/25 px-1.5 py-0.5 font-mono text-[10px] font-medium text-blue-200">
                  Versioned
                </span>
              </div>
              <span className="rounded-lg border border-white/10 bg-[#141923]/90 px-3 py-1 font-mono text-[10.5px] text-slate-300">
                + Linked to source
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-primary-950">
            <span>Memory &amp; reconciliation</span>
            <ArrowRight
              className="size-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-secondary-700"
              aria-hidden="true"
            />
          </div>
        </Link>

        {/* 2. Cited retrieval */}
        <Link
          href={resolveHref('how-notrix-answers')}
          className={`group overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 transition-colors hover:border-secondary-300 ${focusRing}`}
        >
          <div className="notrix-light relative flex h-44 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_72%_25%,#2563EB_0%,#1E3A8A_52%,#0B1221_100%)] p-4">
            <div
              className="pointer-events-none absolute -bottom-8 -left-6 size-32 rounded-full bg-blue-500/20 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative w-full max-w-[236px] space-y-2">
              <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-[#0d1322]/95 px-3 py-1.5 text-[11px] text-slate-200 shadow-md">
                <Search className="size-3 text-blue-300" aria-hidden="true" />
                <span className="truncate">Hybrid pgvector + BM25</span>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#141923]/95 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-white">
                    ACL-verified passage
                  </p>
                  <p className="truncate text-[10.5px] text-slate-400">
                    Exact quote · Source link
                  </p>
                </div>
                <span className="shrink-0 rounded bg-blue-600 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                  Cited
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-primary-950">
            <span>Cited retrieval</span>
            <ArrowRight
              className="size-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-secondary-700"
              aria-hidden="true"
            />
          </div>
        </Link>

        {/* 3. Connectors & MCP */}
        <Link
          href={resolveHref('connectors')}
          className={`group overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 transition-colors hover:border-secondary-300 ${focusRing}`}
        >
          <div className="notrix-light relative flex h-44 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_75%,#1D4ED8_0%,#172554_55%,#0B1221_100%)] p-4">
            <div className="relative grid w-full max-w-[236px] grid-cols-2 gap-2">
              {[
                ['Slack', 'Channels'],
                ['Drive', 'Docs & PDFs'],
                ['Notion', 'Wikis'],
                ['MCP', 'Claude / Cursor'],
              ].map(([name, sub]) => (
                <div
                  key={name}
                  className="rounded-lg border border-white/10 bg-[#121826]/95 px-2.5 py-2 shadow-sm"
                >
                  <p className="text-[11px] font-semibold text-white">{name}</p>
                  <p className="truncate font-mono text-[9.5px] text-blue-200/75">{sub}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-primary-950">
            <span>Connectors &amp; MCP</span>
            <ArrowRight
              className="size-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-secondary-700"
              aria-hidden="true"
            />
          </div>
        </Link>

        {/* 4. Private AWS VPC */}
        <Link
          href={resolveHref('trust-and-security')}
          className={`group overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 transition-colors hover:border-secondary-300 ${focusRing}`}
        >
          <div className="notrix-light relative flex h-44 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_75%_70%,#3b82f6_0%,#172554_55%,#0B1221_100%)] p-4">
            <div className="relative w-full max-w-[236px] space-y-2 rounded-xl border border-white/15 bg-[#0d1322]/95 p-3 shadow-lg">
              <div className="flex items-center justify-between font-mono text-[10px] text-blue-200">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-blue-400" />
                  us-east-1 VPC
                </span>
                <span>KMS-CMK</span>
              </div>
              <div className="flex items-center justify-between rounded bg-white/[0.06] px-2 py-1 text-[11px] text-slate-200">
                <span>Shared channels</span>
                <span className="font-mono text-[10px] text-blue-300">Shared</span>
              </div>
              <div className="flex items-center justify-between rounded bg-white/[0.06] px-2 py-1 text-[11px] text-slate-200">
                <span>Restricted docs</span>
                <span className="font-mono text-[10px] text-amber-300">Owner-only</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-primary-950">
            <span>AWS VPC &amp; permissions</span>
            <ArrowRight
              className="size-4 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-secondary-700"
              aria-hidden="true"
            />
          </div>
        </Link>
      </div>
    </div>
  );
}

function SectionBody({ section }: { section: NotrixDocSection }) {
  return (
    <div className="mt-4 space-y-5 text-base leading-7 text-neutral-700">
      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.steps && (
        <ol>
          {section.steps.map((step, stepIndex) => (
            <li key={step} className="relative flex gap-4 pb-5 last:pb-0">
              {stepIndex < section.steps!.length - 1 && (
                <span className="absolute bottom-0 left-[13px] top-8 w-px bg-neutral-200" aria-hidden="true" />
              )}
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-full border border-secondary-200 bg-secondary-50 text-[13px] font-semibold text-secondary-800"
                aria-hidden="true"
              >
                {stepIndex + 1}
              </span>
              <p className="pt-0.5">{step}</p>
            </li>
          ))}
        </ol>
      )}
      {section.bullets && (
        <ul className="space-y-2">
          {section.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span className="mt-[11px] size-1.5 shrink-0 rounded-full bg-secondary-500/80" aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>
      )}
      {section.points && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {section.points.map((point) => (
            <li key={point.title} className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-5 transition-colors hover:border-secondary-300">
              <p className="font-semibold leading-6 text-primary-950">
                {point.title.replace(/\.$/, '')}
              </p>
              <p className="mt-1.5 text-[15px] leading-6 text-neutral-600">
                {point.text}
              </p>
            </li>
          ))}
        </ul>
      )}
      {section.closing && <p>{section.closing}</p>}
      {section.tabs && <DocsTabs tabs={section.tabs} />}
      {section.callout && <Callout {...section.callout} />}
      {section.note && <Callout tone="note" title="Note" text={section.note} />}
      {section.action && (
        <a
          href={section.action.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex h-10 items-center gap-2 rounded-lg bg-neutral-950 px-4 text-sm font-semibold text-white hover:opacity-90 ${focusRing}`}
        >
          {section.action.label}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    setActive(ids[0]);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-120px 0px -65% 0px' },
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

export function NotrixDocsPage({ slug }: { slug: string }) {
  const page = notrixDocPages.find((candidate) => candidate.slug === slug) ?? notrixDocPages[0];
  const index = notrixDocPages.indexOf(page);
  const group = notrixDocGroups.find((candidate) => candidate.pages.includes(page));
  const previous = notrixDocPages[index - 1];
  const next = notrixDocPages[index + 1];
  const sectionIds = useMemo(
    () => page.sections.map((section) => notrixDocSectionId(section.title)),
    [page],
  );
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="relative min-w-0 xl:grid xl:grid-cols-[minmax(0,1fr)_15rem]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60 [mask-image:linear-gradient(to_bottom,black_30%,transparent)] dark:hidden ${notrixWashClass}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-[34rem] bg-[radial-gradient(62%_56%_at_76%_0%,rgba(37,99,235,0.22),rgba(29,78,216,0.09)_44%,transparent_76%),radial-gradient(44%_38%_at_16%_14%,rgba(30,58,138,0.16),transparent_70%)] dark:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 right-0 hidden h-[28rem] w-[36rem] bg-[radial-gradient(ellipse_at_85%_55%,rgba(37,99,235,0.12),rgba(23,37,84,0.05)_48%,transparent_72%)] dark:block"
      />
      <main className="relative z-10 min-w-0 px-5 pb-12 pt-10 sm:px-8 lg:px-14 lg:pt-12">
        <article key={page.slug} className="docs-enter mx-auto max-w-[46rem]">
          <p className={notrixEyebrowClass}>{group?.title}</p>

          <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-balance font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-primary-950 sm:text-[2.2rem]">
              {page.title}
            </h1>
            <CopyPageMenu page={page} />
          </div>

          <p className="mt-4 text-base leading-7 text-neutral-600 sm:text-[17px]">
            {page.intro}
          </p>

          {page.slug === 'introduction' && <DocsBuildingBlocks />}

          {page.sections.map((section) => {
            const id = notrixDocSectionId(section.title);
            return (
              <section key={section.title} id={id} className="mt-12 scroll-mt-32">
                <h2 className="group/h font-display text-2xl font-bold tracking-[-0.01em] text-primary-950">
                  <a href={`#${id}`} className={`inline-flex items-center gap-2 rounded ${focusRing}`}>
                    {section.title}
                    <Hash
                      className="size-4 text-secondary-600 opacity-0 transition-opacity group-hover/h:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </h2>
                <SectionBody section={section} />
              </section>
            );
          })}

          <nav aria-label="Pagination" className="mt-16 grid gap-3 sm:grid-cols-2">
            {previous ? (
              <Link
                href={notrixDocHref(previous)}
                className={`group rounded-xl border border-neutral-200 p-4 transition-colors hover:border-secondary-300 ${focusRing}`}
              >
                <span className="flex items-center gap-1 text-[13px] text-neutral-500">
                  <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5 group-hover:text-secondary-700" aria-hidden="true" /> Previous
                </span>
                <span className="mt-1 block font-semibold text-primary-950">{previous.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={notrixDocHref(next)}
                className={`group rounded-xl border border-neutral-200 p-4 text-right transition-colors hover:border-secondary-300 ${focusRing}`}
              >
                <span className="flex items-center justify-end gap-1 text-[13px] text-neutral-500">
                  Next <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:text-secondary-700" aria-hidden="true" />
                </span>
                <span className="mt-1 block font-semibold text-primary-950">{next.title}</span>
              </Link>
            )}
          </nav>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-6 text-[13px] text-neutral-500">
            <span>© {new Date().getFullYear()} Notrix</span>
            <span>
              Need help?{' '}
              <a
                href="mailto:yajat@notrix.si"
                className={`font-medium text-primary-950 underline decoration-secondary-300 underline-offset-4 hover:decoration-secondary-600 ${focusRing}`}
              >
                Contact support
              </a>{' '}
              or{' '}
              <a
                href={notrixCalendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-medium text-primary-950 underline decoration-secondary-300 underline-offset-4 hover:decoration-secondary-600 ${focusRing}`}
              >
                book a call
              </a>
              .
            </span>
          </footer>
        </article>
      </main>

      <aside className="relative z-10 hidden xl:block">
        <nav aria-label="On this page" className="sticky top-[6.75rem] py-12 pr-6">
          <p className="flex items-center gap-2 text-xs font-medium text-neutral-500">
            <AlignLeft className="size-3.5 text-secondary-700" aria-hidden="true" />
            On this page
          </p>
          <ul className="mt-3 space-y-2">
            {page.sections.map((section) => {
              const id = notrixDocSectionId(section.title);
              const active = id === activeSection;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`block text-[13px] leading-5 transition-colors ${focusRing} ${
                      active
                        ? 'font-semibold text-secondary-700'
                        : 'text-neutral-500 hover:text-primary-950'
                    }`}
                  >
                    {section.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </div>
  );
}

export function NotrixDocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const slug = pathname.split('/').filter((part) => part && part !== 'docs').pop();
  const page = notrixDocPages.find((candidate) => candidate.slug === slug) ?? notrixDocPages[0];
  const group = notrixDocGroups.find((candidate) => candidate.pages.includes(page));
  const [menuOpen, setMenuOpen] = useState(false);
  useDrawer(menuOpen, setMenuOpen);
  const sidebar = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = sidebar.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !link) return;
    if (link.offsetTop < nav.scrollTop || link.offsetTop + link.offsetHeight > nav.scrollTop + nav.clientHeight) {
      nav.scrollTop = link.offsetTop - nav.clientHeight / 3;
    }
  }, [page.slug]);

  const activeCategory: 'overview' | 'connectors' | 'security' =
    group?.title === 'Connectors' || page.slug === 'ai-tools'
      ? 'connectors'
      : group?.title === 'Security and data' || group?.title === 'Administration'
        ? 'security'
        : 'overview';

  const topTabs = [
    { id: 'overview', label: 'Overview', Icon: BookOpen, slug: 'introduction' },
    { id: 'connectors', label: 'Connectors & MCP', Icon: Plug, slug: 'connectors' },
    { id: 'security', label: 'Security & AWS', Icon: ShieldCheck, slug: 'trust-and-security' },
  ] as const;

  return (
    <div className="notrix-site min-h-screen w-full overflow-x-clip bg-white text-neutral-950">
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-md">
        {/* Top utility row */}
        <div className="flex h-14 items-center justify-between gap-3 px-4 lg:px-6">
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open docs menu"
              aria-expanded={menuOpen}
              aria-controls="notrix-docs-drawer"
              className={`flex size-9 items-center justify-center rounded-lg text-neutral-700 hover:bg-neutral-100 lg:hidden ${focusRing}`}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
            <Link
              href="https://www.notrix.si"
              aria-label="Notrix home"
              className={`flex items-center gap-2 rounded-lg ${focusRing}`}
            >
              <span className="relative size-8 overflow-hidden rounded-lg bg-white" aria-hidden="true">
                <Image
                  src="/static/images/notrix-logo.png"
                  alt=""
                  width={64}
                  height={64}
                  priority
                  className="absolute -top-1.5 left-1/2 size-14 max-w-none -translate-x-1/2 object-contain dark:invert"
                />
              </span>
              <span className="text-[15px] font-semibold tracking-[-0.01em]">Notrix</span>
            </Link>
          </div>

          <div className="hidden w-full max-w-md md:block">
            <DocsSearch shortcut />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="/llms.txt"
              className={`hidden h-8 items-center rounded-lg px-2.5 text-[13px] font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 xl:inline-flex ${focusRing}`}
            >
              llms.txt
            </a>
            <a
              href="mailto:yajat@notrix.si"
              className={`hidden h-8 items-center rounded-lg px-2.5 text-[13px] font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 sm:inline-flex ${focusRing}`}
            >
              Support
            </a>
            <a
              href="https://app.notrix.si"
              className={`hidden h-8 items-center gap-1 rounded-lg bg-neutral-950 px-3 text-[13px] font-semibold text-white hover:opacity-90 sm:inline-flex ${focusRing}`}
            >
              <span>Dashboard</span>
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </a>
            <NotrixThemePicker />
          </div>
        </div>

        {/* Second category row */}
        <nav
          aria-label="Documentation sections"
          className="flex h-11 items-center gap-6 overflow-x-auto px-4 lg:px-6"
        >
          {topTabs.map(({ id, label, Icon, slug: targetSlug }) => {
            const target = notrixDocPages.find((p) => p.slug === targetSlug) ?? notrixDocPages[0];
            const selected = activeCategory === id;
            return (
              <Link
                key={id}
                href={notrixDocHref(target)}
                className={`-mb-px inline-flex h-full shrink-0 items-center gap-2 border-b-2 text-[13px] transition-colors ${focusRing} ${
                  selected
                    ? 'border-secondary-600 font-semibold text-secondary-700'
                    : 'border-transparent text-neutral-500 hover:text-primary-950'
                }`}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      <div className="lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
        <aside className="hidden border-r border-neutral-200 bg-white lg:block">
          <nav
            ref={sidebar}
            aria-label="Documentation"
            className="sticky top-[6.35rem] h-[calc(100vh-6.35rem)] overflow-y-auto overscroll-contain px-3 py-6"
          >
            <DocsNav current={page} />
          </nav>
        </aside>
        {children}
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" id="notrix-docs-drawer">
          <button
            type="button"
            aria-label="Close docs menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <nav
            aria-label="Documentation"
            className="absolute inset-y-0 left-0 flex w-[85%] max-w-xs flex-col gap-5 overflow-y-auto border-r border-neutral-200 bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold">Notrix Docs</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close docs menu"
                className={`flex size-9 items-center justify-center rounded-lg hover:bg-neutral-100 ${focusRing}`}
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <DocsSearch onNavigate={() => setMenuOpen(false)} />
            <DocsNav current={page} onNavigate={() => setMenuOpen(false)} />
          </nav>
        </div>
      )}
    </div>
  );
}
