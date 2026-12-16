import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Cloud,
  Database,
  KeyRound,
  Lock,
  Server,
  ShieldCheck,
  Trash2,
} from 'lucide-react';

import { NotrixDemoDialog, NotrixDemoTrigger } from '@/components/notrix/NotrixDemoDialog';
import { NotrixFooter } from '@/components/notrix/NotrixFooter';
import { NotrixHeader } from '@/components/notrix/NotrixHeader';
import {
  NotrixGlassFrame,
  NotrixRibbon,
  notrixCtaClass,
  notrixEyebrowClass,
  notrixSecondaryCtaClass,
  notrixWashClass,
} from '@/components/notrix/NotrixTheme';

const postureMetrics = [
  {
    metric: 'AWS VPC',
    title: 'Single-tenant deployment',
    detail: 'Private subnets, zero public database access',
  },
  {
    metric: 'KMS-CMK',
    title: 'Customer-owned keys',
    detail: 'You control every encryption key in your account',
  },
  {
    metric: '60s RS256',
    title: 'Signed access grants',
    detail: 'Every request uses short-lived cryptographic tokens',
  },
  {
    metric: '0% Training',
    title: 'Private inference',
    detail: 'Customer knowledge never trains shared models',
  },
] as const;

const vpcTiles = [
  {
    title: 'Private Knowledge Store',
    body: 'RDS PostgreSQL + pgvector inside isolated VPC subnets.',
  },
  {
    title: 'Encrypted Object Storage',
    body: 'S3 files & backups encrypted with your AWS KMS key.',
  },
  {
    title: 'Secrets Manager Tokens',
    body: 'Slack, Drive, Notion, Jira & CRM credentials stay local.',
  },
  {
    title: 'Private AI Inference',
    body: 'Amazon Bedrock in your region, or your OpenAI / Anthropic key.',
  },
] as const;

const controlPlaneItems = [
  'Authentication & workspace membership metadata only',
  'Stack health via a read-only IAM role you can revoke anytime',
  'Mints 60-second RS256 signed grants for authorized queries',
  'Relays Slack webhook event IDs transiently — never stores content',
] as const;

const commitments = [
  {
    index: '01',
    icon: Cloud,
    title: 'Deployment model',
    body: 'Notrix is designed for customer-controlled cloud deployment. The exact architecture, cloud account, region, network boundaries, and operational responsibilities are documented before a pilot begins.',
  },
  {
    index: '02',
    icon: Database,
    title: 'Data storage and processing',
    body: 'Connected company knowledge remains in the storage locations agreed for the deployment. Notrix processes only the information needed to retrieve sources and produce an answer. Customer data is not used to train shared models.',
  },
  {
    index: '03',
    icon: KeyRound,
    title: 'Identity and permissions',
    body: 'Workspace access is tied to approved identities. Source permissions and deployment policy determine which material a user may retrieve. Administrators control connected sources and user access.',
  },
  {
    index: '04',
    icon: Lock,
    title: 'Notrix access',
    body: 'Notrix personnel do not receive routine access to customer knowledge. Any temporary support access must be authorized, limited to the required purpose, and removed when the work is complete.',
  },
  {
    index: '05',
    icon: Server,
    title: 'External providers',
    body: 'Cloud, model, monitoring, and support providers vary by deployment. Providers that may process customer information are identified during security review and documented in the applicable agreement.',
  },
  {
    index: '06',
    icon: Trash2,
    title: 'Retention and deletion',
    body: 'Retention follows the agreed deployment configuration. At the end of a pilot or service term, customer-controlled resources can be disconnected and Notrix-held service data is deleted according to the written agreement, subject to legal obligations and documented backups.',
  },
] as const;

export function NotrixSecurityPage() {
  return (
    <div className="notrix-site w-full overflow-x-clip bg-white text-neutral-950">
      <div className="mx-auto w-full max-w-screen-2xl px-3 pt-3 sm:px-5 sm:pt-6">
        <NotrixHeader />
      </div>

      {/* Hero */}
      <section className={`px-5 pb-16 pt-14 text-center sm:px-6 sm:pt-20 ${notrixWashClass}`}>
        <div className="mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-700">
            <ShieldCheck className="size-3.5 text-secondary-700" aria-hidden="true" />
            <span>Security &amp; data ownership</span>
          </p>
          <h1 className="mt-5 font-serif text-balance text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-neutral-950 sm:text-[54px]">
            Your data. Your environment.
            <span className="mt-1 block italic text-secondary-700">Your control.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
            Security details should be concrete before your team connects a source. Notrix separates control from storage so your company knowledge stays inside your own AWS account.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <NotrixDemoTrigger className={`${notrixCtaClass} whitespace-nowrap`}>
              Book a security walkthrough
              <ArrowRight className="size-4" aria-hidden="true" />
            </NotrixDemoTrigger>
            <Link
              href="/docs/trust-and-security"
              className={`${notrixSecondaryCtaClass} whitespace-nowrap`}
            >
              Read security docs
            </Link>
          </div>
        </div>

        {/* 4-Column Posture Metrics Strip */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
          {postureMetrics.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-neutral-200 bg-white p-5"
            >
              <p className="font-mono text-lg font-semibold text-secondary-700">
                {item.metric}
              </p>
              <h2 className="mt-2 text-sm font-semibold text-primary-950">{item.title}</h2>
              <p className="mt-1 text-xs leading-5 text-neutral-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Trust Boundary */}
      <section className="border-y border-neutral-200 bg-neutral-50 px-5 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className={notrixEyebrowClass}>Architecture boundary</p>
            <h2 className="mt-3 font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-4xl">
              Strict separation between control and storage.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.25fr_0.95fr]">
            {/* Left: Customer AWS VPC */}
            <article className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-secondary-700">
                    <Cloud className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-secondary-700">
                      Data Plane
                    </p>
                    <h3 className="text-base font-semibold text-primary-950">
                      Your AWS Account (VPC Boundary)
                    </h3>
                  </div>
                </div>
                <span className="rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                  Customer controlled
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {vpcTiles.map((tile) => (
                  <div
                    key={tile.title}
                    className="rounded-xl border border-neutral-200 bg-neutral-50 p-4"
                  >
                    <h4 className="text-sm font-semibold text-primary-950">{tile.title}</h4>
                    <p className="mt-1.5 text-xs leading-5 text-neutral-600">{tile.body}</p>
                  </div>
                ))}
              </div>
            </article>

            {/* Right: Notrix Control Plane */}
            <article className="notrix-light flex flex-col justify-between rounded-2xl border border-blue-400/20 bg-[linear-gradient(155deg,#0B1221,#172554_60%,#1E3A8A)] p-6 text-white sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-blue-200">
                      <ShieldCheck className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-blue-300">
                        Control Plane
                      </p>
                      <h3 className="text-base font-semibold text-white">
                        Notrix Platform
                      </h3>
                    </div>
                  </div>
                  <span className="rounded border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-100">
                    Zero content stored
                  </span>
                </div>

                <ul className="mt-6 space-y-3 text-sm leading-6 text-blue-100/90">
                  {controlPlaneItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-1 size-4 shrink-0 text-blue-300" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 border-t border-white/15 pt-4 font-mono text-[11px] leading-5 text-blue-200/80">
                Revoke IAM or delete the CloudFormation stack anytime from AWS Console.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 6 Reviewed Security Commitments */}
      <section className="px-5 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className={notrixEyebrowClass}>Security commitments</p>
              <h2 className="mt-3 font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-4xl">
                Concrete commitments before you connect a source.
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              Last updated · October 20, 2026
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {commitments.map(({ index, icon: Icon, title, body }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex size-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-secondary-700">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-neutral-400">
                    {index}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-primary-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Security Walkthrough Banner */}
      <section className="relative overflow-hidden px-5 py-16 text-center sm:px-6 sm:py-20">
        <NotrixRibbon className="pointer-events-none absolute inset-0 size-full" />
        <NotrixGlassFrame
          className="relative mx-auto max-w-4xl"
          innerClassName="bg-white/90 px-6 py-10 sm:px-12 sm:py-14"
        >
          <h2 className="font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-4xl">
            Reviewing Notrix for your security team?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-neutral-600">
            Reach out for deployment-specific architecture documentation, IAM policy scope, or a live walkthrough.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <NotrixDemoTrigger className={`${notrixCtaClass} whitespace-nowrap`}>
              Book a security review
              <ArrowRight className="size-4" aria-hidden="true" />
            </NotrixDemoTrigger>
            <a
              href="mailto:yajat@notrix.si"
              className={`${notrixSecondaryCtaClass} whitespace-nowrap`}
            >
              Email yajat@notrix.si
            </a>
          </div>
        </NotrixGlassFrame>
      </section>

      <NotrixFooter />
      <NotrixDemoDialog />
    </div>
  );
}
