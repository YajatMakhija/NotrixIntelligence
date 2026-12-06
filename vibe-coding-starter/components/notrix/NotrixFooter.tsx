import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

import { NotrixDemoTrigger } from '@/components/notrix/NotrixDemoDialog';
import { NotrixThemePicker } from '@/components/notrix/NotrixThemePicker';
import { notrixAppLoginUrl, notrixSignupUrl } from '@/data/notrix/landing';

const footerColumns = [
  {
    heading: 'Product',
    links: [
      { label: 'Product', href: '/product', external: false },
      { label: 'How it works', href: '/how-it-works', external: false },
      { label: 'Pricing', href: '/pricing', external: false },
      { label: 'Documentation', href: 'https://docs.notrix.si', external: true },
    ],
  },
  {
    heading: 'Trust & Security',
    links: [
      { label: 'Security', href: '/security', external: false },
      { label: 'AWS VPC Architecture', href: '/#aws', external: false },
      { label: 'Privacy Policy', href: '/privacy', external: false },
      { label: 'Terms of Service', href: '/terms', external: false },
    ],
  },
  {
    heading: 'Account',
    links: [
      { label: 'Sign in', href: notrixAppLoginUrl, external: true },
      { label: 'Create account', href: notrixSignupUrl, external: true },
      { label: 'llms.txt', href: '/llms.txt', external: false },
      { label: 'Support', href: 'mailto:yajat@notrix.si', external: true },
    ],
  },
] as const;

export function NotrixFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white px-5 py-14 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.7fr_1fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            aria-label="Notrix home"
            className="inline-flex items-center gap-2.5 rounded-lg"
          >
            <span
              className="relative size-8 overflow-hidden rounded-lg bg-white"
              aria-hidden="true"
            >
              <Image
                src="/static/images/notrix-logo.png"
                alt=""
                width={64}
                height={64}
                sizes="64px"
                className="absolute -top-2 left-1/2 size-14 max-w-none -translate-x-1/2 object-contain dark:invert"
              />
            </span>
            <span className="text-base font-semibold tracking-[-0.015em] text-neutral-950">
              Notrix
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-neutral-500">
            Private company memory infrastructure deployed inside your own AWS VPC.
          </p>
          <p className="mt-4 text-sm text-neutral-600">
            Contact:{' '}
            <a
              href="mailto:yajat@notrix.si"
              className="font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950"
            >
              yajat@notrix.si
            </a>
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={notrixSignupUrl}
              className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-neutral-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              Get started
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <NotrixDemoTrigger className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full border border-neutral-200 bg-white px-4 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100">
              Book a demo
            </NotrixDemoTrigger>
          </div>
        </div>

        {footerColumns.map((column) => (
          <div key={column.heading}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-950">
              {column.heading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {column.links.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      className="text-neutral-600 transition-colors hover:text-neutral-950"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-neutral-600 transition-colors hover:text-neutral-950"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-6">
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} Notrix Intelligence.
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            All systems operational · AWS VPC Native
          </span>
        </div>
        <NotrixThemePicker />
      </div>
    </footer>
  );
}
