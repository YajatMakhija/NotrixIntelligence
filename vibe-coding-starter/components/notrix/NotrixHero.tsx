'use client';

import { ArrowRight, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

import { NotrixConversationStack } from '@/components/notrix/NotrixConversationStack';
import { NotrixDemoTrigger } from '@/components/notrix/NotrixDemoDialog';
import { notrixSignupUrl } from '@/data/notrix/landing';
import {
  NotrixGlassFrame,
  NotrixRibbon,
  notrixCtaClass,
  notrixSecondaryCtaClass,
} from '@/components/notrix/NotrixTheme';

// Staggered entrance: badge, headline, copy and buttons rise in turn, then the chat card settles in.
const rise = (index: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: 0.04 + index * 0.06, ease: [0.22, 1, 0.36, 1] as const },
});

export function NotrixHero() {
  const reduce = useReducedMotion();
  const step = (index: number) => (reduce ? {} : rise(index));
  return (
    <section id="product" className="relative overflow-hidden">
      <NotrixRibbon className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px] w-full sm:h-[460px] lg:inset-0 lg:h-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-2/3 bg-[radial-gradient(ellipse_at_bottom_left,theme(colors.secondary.100),transparent_70%)] [mask-image:linear-gradient(to_bottom,black_30%,transparent)]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1344px] gap-12 px-5 pb-16 pt-12 sm:px-6 sm:pt-14 md:px-8 md:pt-16 lg:min-h-[640px] lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-10 lg:pb-20 lg:pt-16 xl:grid-cols-[minmax(0,600px)_minmax(0,600px)] xl:justify-between xl:px-12">
        <div className="max-w-[600px]">
          <motion.p {...step(0)} className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 py-1 pl-1.5 pr-3.5 text-sm font-medium text-neutral-700 shadow-sm shadow-neutral-200/50 backdrop-blur">
            <span className="rounded-full notrix-light bg-[linear-gradient(135deg,#3157e8,#3b82f6)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
              New
            </span>
            <span>
              Private company memory<span className="hidden sm:inline"> for teams and AI agents</span>
            </span>
          </motion.p>
          <motion.h1
            {...step(1)}
            className="mt-7 font-serif text-[44px] font-normal leading-[1.04] tracking-[-0.025em] text-neutral-950 sm:text-[58px]"
          >
            <span className="block">Your company’s memory.</span>
            <span className="mt-1 block italic text-secondary-700">Private to your cloud.</span>
          </motion.h1>
          <motion.p {...step(2)} className="mt-6 max-w-xl lg:max-w-[31rem] text-pretty text-base leading-6 text-neutral-600 sm:text-lg sm:leading-7">
            Connect Slack, docs, tickets, and wikis so your team and AI agents get accurate, cited answers inside your own AWS account.
          </motion.p>
          <motion.div {...step(3)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={notrixSignupUrl} className={`${notrixCtaClass} group transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0`}>
              Get started
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <NotrixDemoTrigger className={`${notrixSecondaryCtaClass} transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0`}>
              Book a demo
            </NotrixDemoTrigger>
          </motion.div>
          <motion.ul
            {...step(4)}
            className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-neutral-200/80 pt-5 text-[11.5px] font-medium text-neutral-600"
          >
            {[
              'Runs in your AWS',
              'Zero data stored',
              'Permission-aware',
              'Slack, Web & MCP',
            ].map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 shrink-0 text-secondary-700" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="mx-auto w-full max-w-[600px] lg:mx-0 lg:ml-auto"
          {...(reduce ? {} : { initial: { opacity: 0, y: 16, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] as const } })}
        >
          <NotrixGlassFrame className="w-full shadow-[0_18px_40px_-20px_rgba(23,37,84,0.22)]">
            <div className="px-3 py-8 sm:px-8 sm:py-12">
              <NotrixConversationStack flush />
            </div>
          </NotrixGlassFrame>
        </motion.div>
      </div>
    </section>
  );
}
