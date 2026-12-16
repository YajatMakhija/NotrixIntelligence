'use client';

import * as Dialog from '@radix-ui/react-dialog';
import Image from 'next/image';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  Bell,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Cloud,
  Copy,
  CreditCard,
  Database,
  Folder,
  Home,
  Layers3,
  Menu,
  MessageCircle,
  Moon,
  Network,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useThemeSwitch } from '@/components/shared/useThemeSwitch';

type Nav = { label: string; href: string; icon: LucideIcon };
type Action = Nav & { eyebrow: string; description: string; action: string };
const join = (...items: Array<string | false | undefined>) =>
  items.filter(Boolean).join(' ');

const nav: Array<{ group?: string; items: Nav[] }> = [
  { items: [{ label: 'Overview', href: '/dashboard', icon: Home }] },
  {
    group: 'Workspace',
    items: [
      { label: 'Ask Notrix', href: '/ask', icon: MessageCircle },
      { label: 'Knowledge', href: '/knowledge', icon: Layers3 },
      { label: 'Sources', href: '/sources', icon: Folder },
      { label: 'Connectors', href: '/connectors', icon: Network },
      { label: 'Environment', href: '/environment', icon: Cloud },
    ],
  },
  {
    group: 'Monitoring',
    items: [{ label: 'Activity', href: '/activity', icon: Activity }],
  },
  {
    group: 'Admin',
    items: [
      { label: 'Billing', href: '/settings/billing', icon: CreditCard },
      { label: 'Settings', href: '/settings', icon: Settings },
    ],
  },
];

const tabs = ['Knowledge', 'Connections', 'Workspace'] as const;
type Tab = (typeof tabs)[number];
const actions: Record<Tab, Action[]> = {
  Knowledge: [
    {
      eyebrow: 'Start here',
      label: 'Ask your Company Brain',
      description:
        'Find company information and understand past decisions with answers linked to their sources.',
      action: 'Ask a question',
      href: '/ask',
      icon: MessageCircle,
    },
    {
      eyebrow: 'Use your sources',
      label: 'Add your first source',
      description:
        'Upload a document or connect a supported tool to bring your workspace knowledge together.',
      action: 'Add a source',
      href: '/sources',
      icon: Plus,
    },
    {
      eyebrow: 'Explore',
      label: 'Explore your knowledge',
      description:
        'Browse indexed sources and inspect the information available to your workspace.',
      action: 'Open knowledge',
      href: '/knowledge',
      icon: BookOpen,
    },
  ],
  Connections: [
    {
      eyebrow: 'Required',
      label: 'Connect your environment',
      description:
        'Choose where Notrix can process workspace knowledge before adding sources.',
      action: 'Open environment',
      href: '/environment',
      icon: Cloud,
    },
    {
      eyebrow: 'Available',
      label: 'Review connectors',
      description:
        'See which knowledge systems are supported and what each connection can access.',
      action: 'View connectors',
      href: '/connectors',
      icon: Network,
    },
    {
      eyebrow: 'No sources yet',
      label: 'Add company knowledge',
      description:
        'Start with one reliable source so your team can test answers and citations.',
      action: 'Add a source',
      href: '/sources',
      icon: Database,
    },
  ],
  Workspace: [
    {
      eyebrow: 'Administration',
      label: 'Invite your team',
      description:
        'Manage who can use the workspace after identity and access controls are configured.',
      action: 'Manage members',
      href: '/settings',
      icon: Users,
    },
    {
      eyebrow: 'Monitoring',
      label: 'Review workspace activity',
      description:
        'Inspect questions, source changes, and connector events when activity becomes available.',
      action: 'Open activity',
      href: '/activity',
      icon: Activity,
    },
    {
      eyebrow: 'Configuration',
      label: 'Set workspace preferences',
      description:
        'Review workspace identity, access, and answer behavior from one settings area.',
      action: 'Open settings',
      href: '/settings',
      icon: Settings,
    },
  ],
};

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400';
const textLink =
  'inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300 ' +
  focus;
const card =
  'rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900';

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/dashboard"
      aria-label="Notrix dashboard"
      className={'flex items-center gap-2 rounded-xl ' + focus}
    >
      <span
        className="relative block size-9 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-slate-200"
        aria-hidden="true"
      >
        <Image
          src="/static/images/notrix-logo.png"
          alt=""
          width={1254}
          height={1254}
          priority
          className="absolute -top-2 left-1/2 size-16 max-w-none -translate-x-1/2 object-contain"
        />
      </span>
      {!compact && (
        <span>
          <span className="block text-sm font-semibold text-slate-950 dark:text-white">
            Notrix
          </span>
          <span className="block text-xs text-slate-500 dark:text-slate-400">
            Company Brain
          </span>
        </span>
      )}
    </Link>
  );
}

function Sidebar({
  compact = false,
  close,
}: {
  compact?: boolean;
  close?: () => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className={compact ? 'flex justify-center px-3 pt-5' : 'px-3 pt-5'}>
        <Logo compact={compact} />
      </div>
      {!compact && (
        <label className="mx-3 mt-4 block">
          <span className="sr-only">Current workspace</span>
          <span className="relative block">
            <select
              defaultValue="notrix"
              className="h-10 w-full appearance-none rounded-xl border-0 bg-blue-100/70 py-0 pl-3 pr-9 text-sm font-medium text-slate-800 focus:ring-2 focus:ring-blue-500 dark:bg-blue-950/60 dark:text-slate-100"
            >
              <option value="notrix">Notrix workspace</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
          </span>
        </label>
      )}
      <button
        type="button"
        aria-label="Search workspace"
        title={compact ? 'Search workspace' : undefined}
        className={join(
          'mt-4 flex h-10 items-center rounded-xl text-sm text-slate-600 hover:bg-white/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white',
          focus,
          compact ? 'mx-auto w-11 justify-center' : 'mx-2 gap-3 px-3',
        )}
      >
        <Search className="size-4" aria-hidden="true" />
        {!compact && <span>Search</span>}
      </button>
      <nav
        aria-label="Workspace navigation"
        className="mt-4 min-h-0 flex-1 overflow-y-auto px-2 pb-4"
      >
        {nav.map((section, sectionIndex) => (
          <div
            key={section.group ?? 'overview'}
            className={sectionIndex ? 'mt-5' : ''}
          >
            {section.group && !compact && (
              <p className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {section.group}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = item.href === '/dashboard';
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={close}
                    aria-current={active ? 'page' : undefined}
                    title={compact ? item.label : undefined}
                    className={join(
                      'flex h-10 items-center rounded-xl text-sm font-medium',
                      focus,
                      compact ? 'justify-center' : 'gap-3 px-3',
                      active
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                        : 'text-slate-600 hover:bg-white/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white',
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {!compact && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
      <div className="border-t border-slate-200 p-3 dark:border-slate-800">
        {compact ? (
          <button
            type="button"
            title="Help"
            aria-label="Open help"
            className="mx-auto flex size-11 items-center justify-center rounded-xl text-slate-500 hover:bg-white dark:hover:bg-slate-800"
          >
            <CircleHelp className="size-4" />
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white dark:bg-white dark:text-slate-900">
              YM
            </span>
            <span>
              <span className="block text-xs font-semibold">Yajat</span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                Administrator
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function ThemeButton() {
  const [mounted, setMounted] = useState(false);
  const { currentTheme, updateTheme } = useThemeSwitch();
  useEffect(() => setMounted(true), []);
  const dark = mounted && currentTheme === 'dark';
  return (
    <button
      type="button"
      onClick={updateTheme}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={
        'flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white ' +
        focus
      }
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function NotrixDashboard() {
  const [drawer, setDrawer] = useState(false);
  const [tab, setTab] = useState<Tab>('Knowledge');
  const [copyStatus, setCopyStatus] = useState('');
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabIndex = tabs.indexOf(tab);

  const moveTab = (next: number) => {
    const index = (next + tabs.length) % tabs.length;
    setTab(tabs[index]);
    requestAnimationFrame(() => refs.current[index]?.focus());
  };

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText('local-preview');
      setCopyStatus('Workspace ID copied');
    } catch {
      setCopyStatus('Copy failed. Workspace ID: local-preview');
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-20 border-r border-slate-200 bg-slate-100/90 md:block lg:w-60 dark:border-slate-800 dark:bg-slate-900">
        <div className="hidden h-full lg:block">
          <Sidebar />
        </div>
        <div className="h-full lg:hidden">
          <Sidebar compact />
        </div>
      </aside>

      <Dialog.Root open={drawer} onOpenChange={setDrawer}>
        <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-950/95">
          <Dialog.Trigger asChild>
            <button
              type="button"
              aria-label="Open navigation"
              className={
                'flex size-11 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 ' +
                focus
              }
            >
              <Menu className="size-5" />
            </button>
          </Dialog.Trigger>
          <Logo />
          <button
            type="button"
            aria-label="Notifications: none unread"
            className="flex size-11 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            <Bell className="size-5" />
          </button>
        </div>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm" />
          <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-[min(19rem,calc(100vw-3rem))] border-r border-slate-200 bg-slate-100 shadow-2xl outline-none dark:border-slate-800 dark:bg-slate-900">
            <Dialog.Title className="sr-only">
              Workspace navigation
            </Dialog.Title>
            <Dialog.Description className="sr-only">
              Navigate between the Notrix workspace areas.
            </Dialog.Description>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close navigation"
                className={
                  'absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-xl text-slate-500 hover:bg-white dark:hover:bg-slate-800 ' +
                  focus
                }
              >
                <X className="size-5" />
              </button>
            </Dialog.Close>
            <Sidebar close={() => setDrawer(false)} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <main className="w-full md:pl-20 lg:pl-60">
        <div className="relative mx-auto min-h-screen w-full max-w-screen-2xl overflow-hidden px-4 pb-16 pt-6 sm:px-6 md:px-8 md:pt-8 xl:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 hidden h-48 w-3/5 bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] bg-[size:14px_14px] text-blue-300 opacity-40 [mask-image:linear-gradient(to_bottom_left,black,transparent_72%)] md:block dark:text-blue-700 dark:opacity-20"
          />
          <header className="relative">
            <div className="flex flex-wrap items-center justify-end gap-2">
              <span className="inline-flex h-9 items-center rounded-full bg-blue-50 px-4 text-xs font-semibold text-blue-700 ring-1 ring-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-900">
                Local preview
              </span>
              <ThemeButton />
              <button
                type="button"
                aria-label="Notifications: none unread"
                title="Notifications"
                className="flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <Bell className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Open account menu for Yajat"
                title="Account"
                className="flex size-11 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white dark:bg-white dark:text-slate-900"
              >
                YM
              </button>
            </div>
            <div className="mt-8 flex flex-col gap-6 sm:mt-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="mb-3 text-sm font-semibold text-blue-700 dark:text-blue-300">
                  Overview
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl xl:text-5xl dark:text-white">
                  Welcome back, Yajat
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400">
                  Set up your Company Brain, connect trusted knowledge, and help
                  your team find answers with sources.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/activity"
                  className="inline-flex h-10 items-center rounded-lg border border-blue-500 px-4 text-sm font-semibold text-blue-700 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-300"
                >
                  View activity
                </Link>
                <Link
                  href="/environment"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Connect environment
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </header>

          <section
            aria-label="Workspace overview"
            className="mt-10 grid gap-4 lg:grid-cols-2"
          >
            <article className={card}>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Workspace
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Notrix workspace
              </h2>
              <div className="my-6 h-px bg-slate-200 dark:bg-slate-800" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    Workspace ID
                  </p>
                  <div className="mt-2 flex h-14 items-center gap-3 rounded-xl border border-blue-200 bg-slate-50 px-4 dark:border-blue-900 dark:bg-slate-950">
                    <span
                      title="local-preview"
                      className="min-w-0 flex-1 truncate font-mono text-sm font-semibold"
                    >
                      local-preview
                    </span>
                    <button
                      type="button"
                      onClick={copyId}
                      aria-label="Copy workspace ID"
                      title="Copy workspace ID"
                      className={
                        'flex size-9 items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-blue-700 dark:hover:bg-slate-800 ' +
                        focus
                      }
                    >
                      <Copy className="size-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    Environment
                  </p>
                  <div className="mt-2 flex h-14 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 dark:border-slate-700 dark:bg-slate-950">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full bg-amber-500"
                    />
                    <span className="text-sm font-semibold">Not connected</span>
                  </div>
                </div>
              </div>
              <Link href="/settings" className={textLink + ' mt-8'}>
                Manage workspace
                <ArrowRight className="size-4" />
              </Link>
            </article>
            <article className={card}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    Company Brain
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                    Ask with evidence
                  </h2>
                </div>
                <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                  Ready to set up
                </span>
              </div>
              <div className="my-6 h-px bg-slate-200 dark:bg-slate-800" />
              <p className="text-base leading-7 text-slate-600 dark:text-slate-400">
                Ask a question, understand a company decision, or catch up on a
                project with answers linked to their original sources.
              </p>
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                <div className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    <Sparkles className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">
                      No sources connected yet
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      Add one trusted source to begin testing cited answers.
                    </p>
                  </div>
                </div>
              </div>
              <Link href="/ask" className={textLink + ' mt-6'}>
                Ask Notrix
                <ArrowRight className="size-4" />
              </Link>
            </article>
          </section>

          <section className="mt-14 sm:mt-16" aria-labelledby="get-started">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                  Get started
                </p>
                <h2
                  id="get-started"
                  className="mt-3 text-2xl font-semibold tracking-tight"
                >
                  Build your workspace foundation
                </h2>
              </div>
              <Link href="/knowledge" className={textLink}>
                View all tools
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div
              role="tablist"
              aria-label="Getting started categories"
              className="mt-8 flex gap-3 overflow-x-auto pb-1"
            >
              {tabs.map((item, index) => {
                const selected = item === tab;
                return (
                  <button
                    key={item}
                    ref={(node) => {
                      refs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={'tab-' + item.toLowerCase()}
                    aria-selected={selected}
                    aria-controls={'panel-' + item.toLowerCase()}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setTab(item)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowRight') {
                        event.preventDefault();
                        moveTab(tabIndex + 1);
                      }
                      if (event.key === 'ArrowLeft') {
                        event.preventDefault();
                        moveTab(tabIndex - 1);
                      }
                      if (event.key === 'Home') {
                        event.preventDefault();
                        moveTab(0);
                      }
                      if (event.key === 'End') {
                        event.preventDefault();
                        moveTab(tabs.length - 1);
                      }
                    }}
                    className={join(
                      'min-w-36 flex-1 border-b-4 px-3 pb-3 text-left text-sm ' +
                        focus,
                      selected
                        ? 'border-blue-600 font-semibold dark:border-blue-400'
                        : 'border-slate-200 font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400',
                    )}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            <div
              role="tabpanel"
              id={'panel-' + tab.toLowerCase()}
              aria-labelledby={'tab-' + tab.toLowerCase()}
              className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
            >
              {actions[tab].map((action) => {
                const Icon = action.icon;
                return (
                  <article
                    key={action.label}
                    className={
                      card +
                      ' group flex min-h-64 flex-col hover:border-blue-300 dark:hover:border-blue-700'
                    }
                  >
                    <div className="flex justify-between gap-4">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        <Icon className="size-5" />
                      </span>
                      <span className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                        {action.eyebrow}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight">
                      {action.label}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {action.description}
                    </p>
                    <Link href={action.href} className={textLink + ' mt-6'}>
                      {action.action}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>

          <div aria-live="polite" className="sr-only">
            {copyStatus}
          </div>
          <section
            aria-label="Workspace status"
            className="mt-10 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex gap-3">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-slate-500" />
              <div>
                <p className="text-sm font-semibold">Setup status</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Environment and sources are not connected in this local
                  preview.
                </p>
              </div>
            </div>
            <Link
              href="/environment"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-blue-500 bg-white px-4 text-sm font-semibold text-blue-700 hover:bg-blue-50 dark:border-blue-400 dark:bg-slate-950 dark:text-blue-300"
            >
              Continue setup
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}
