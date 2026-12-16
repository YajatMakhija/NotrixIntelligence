import { ArrowRight, Calculator, Check, Cloud, Sparkles } from 'lucide-react';

import { NotrixDemoDialog, NotrixDemoTrigger } from '@/components/notrix/NotrixDemoDialog';
import { NotrixFooter } from '@/components/notrix/NotrixFooter';
import { NotrixHeader } from '@/components/notrix/NotrixHeader';
import {
  NotrixGlassFrame,
  notrixCtaClass,
  notrixEyebrowClass,
  notrixSecondaryCtaClass,
  notrixWashClass,
} from '@/components/notrix/NotrixTheme';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/shared/ui/accordion';
import { notrixSignupUrl } from '@/data/notrix/landing';

const knowledgeItems = [
  'Ask in Slack and on the web with inline citations',
  'All 10 connectors plus PDF, Office & Markdown uploads',
  'Answers only from evidence, or an honest “no source”',
  'Governed company memory with owner approvals & history',
] as const;

const controlItems = [
  'Runs privately inside your own AWS VPC',
  'Amazon Bedrock by default, or your own OpenAI / Anthropic key',
  'Read-only MCP access for Claude Desktop & Cursor',
  'Permission-scoped retrieval, audit logs & deletion receipts',
] as const;

const directCosts = [
  {
    icon: Cloud,
    tag: 'Billed by AWS',
    title: 'Your AWS storage & compute',
    body: 'RDS PostgreSQL + pgvector, S3 object storage, and isolated private compute are billed directly in your AWS account at standard AWS prices.',
  },
  {
    icon: Sparkles,
    tag: '0% markup',
    title: 'Amazon Bedrock or BYOK',
    body: 'Uses Amazon Bedrock inside your AWS region by default, or your own Anthropic or OpenAI API key under your own provider agreement.',
  },
  {
    icon: Calculator,
    tag: 'Estimated up front',
    title: 'Transparent sizing up front',
    body: 'On a short walkthrough call we estimate monthly AWS and model usage for your team size and sources before you install anything.',
  },
] as const;

const faqs = [
  ['Is the price per person?', 'No. Notrix is $200 a month for your workspace, billed monthly, with unlimited seats.'],
  ['What else do we pay for?', 'Two things, paid directly and never through Notrix: your AWS storage and hosting, billed by AWS in your own account, and AI usage via Amazon Bedrock or your own Anthropic or OpenAI API key. Notrix adds zero markup to either.'],
  ['Why is it set up this way?', 'So your knowledge never leaves infrastructure you own. Your files live in your AWS account, and AI inference runs inside your account or under your own agreement.'],
  ['How do we start?', 'Create an account with Google or your work email, name your workspace and install Notrix in your AWS account from the dashboard. Prefer a walkthrough first? Book a demo.'],
  ['Can we cancel?', 'Yes. And because everything runs in your AWS account, you can delete the whole installation yourself anytime.'],
] as const;

export function NotrixPricingPage() {
  return (
    <div className="notrix-site w-full overflow-x-clip bg-white text-neutral-950">
      <div className="mx-auto w-full max-w-screen-2xl px-3 pt-3 sm:px-5 sm:pt-6">
        <NotrixHeader />
      </div>

      {/* Hero */}
      <section className={`px-5 pb-12 pt-14 text-center sm:px-6 sm:pt-20 ${notrixWashClass}`}>
        <div className="mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-700">
            <span className="size-1.5 rounded-full bg-secondary-500" aria-hidden="true" />
            <span>Transparent BYOC pricing</span>
          </p>
          <h1 className="mt-5 font-serif text-balance text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-neutral-950 sm:text-[54px]">
            One plan.
            <span className="italic text-secondary-700"> Your cloud, your bill.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">
            $200 a month for the Notrix software. You pay for your own AWS and your own AI model directly, to AWS and your model provider. Notrix adds no markup.
          </p>
        </div>

        {/* Flagship Single-Plan Frame */}
        <div className="mt-10 text-left">
          <NotrixGlassFrame
            className="mx-auto max-w-5xl"
            innerClassName="overflow-hidden bg-white"
          >
            <div
              className="h-px w-full bg-gradient-to-r from-transparent via-secondary-500/60 to-transparent"
              aria-hidden="true"
            />
            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.95fr_1.25fr] lg:gap-12">
              {/* Left: Price & Actions */}
              <div>
                <span className="inline-flex rounded-full border border-secondary-200 bg-secondary-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-secondary-800">
                  Workspace Plan
                </span>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-5xl font-semibold tracking-[-0.03em] text-primary-950 sm:text-6xl">
                    $200
                  </span>
                  <span className="text-base text-neutral-500">/ month</span>
                </div>
                <p className="mt-1 text-sm font-medium text-neutral-700">Notrix software only. AWS and AI model costs are extra.</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {['Unlimited seats', 'All 10 connectors', 'Your AWS VPC'].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 font-mono text-[11px] text-neutral-700"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-sm leading-6 text-amber-950">
                  <p className="font-semibold">Not included: you pay for your AWS and your AI model</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5">
                    <li><strong>AWS:</strong> Notrix runs in your AWS account, so AWS bills you directly for the database, storage and compute.</li>
                    <li><strong>AI model:</strong> Amazon Bedrock is billed by AWS in your account, or bring your own Anthropic or OpenAI key and pay them directly.</li>
                  </ul>
                </div>

                <p className="mt-4 text-sm leading-6 text-neutral-600">
                  Flat per-workspace license, billed monthly. Deploy in your AWS account in under 15 minutes.
                </p>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <a href={notrixSignupUrl} className={`${notrixCtaClass} whitespace-nowrap`}>
                    Get started <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                  <NotrixDemoTrigger className={`${notrixSecondaryCtaClass} whitespace-nowrap`}>
                    Book a demo
                  </NotrixDemoTrigger>
                </div>

                <p className="mt-4 text-xs text-neutral-500">
                  Cancel anytime · Delete your stack whenever you want.
                </p>
              </div>

              {/* Right: Grouped Capability Checklist */}
              <div className="border-t border-neutral-200 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary-700">
                    Knowledge &amp; Memory
                  </p>
                  <ul className="mt-3.5 space-y-2.5 text-sm text-neutral-700">
                    {knowledgeItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-secondary-50 text-secondary-700">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary-700">
                    Cloud, Agents &amp; Control
                  </p>
                  <ul className="mt-3.5 space-y-2.5 text-sm text-neutral-700">
                    {controlItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-secondary-50 text-secondary-700">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Enterprise Strip */}
            <div className="flex flex-col justify-between gap-3 border-t border-neutral-200 bg-neutral-50 px-6 py-4 sm:flex-row sm:items-center sm:px-10">
              <p className="text-sm text-neutral-600">
                Need multi-workspace rollout, custom SLA, or procurement paperwork?
              </p>
              <a
                href="mailto:yajat@notrix.si"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary-950 transition-colors hover:text-secondary-700"
              >
                Talk to founder (yajat@notrix.si)
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </NotrixGlassFrame>
        </div>
      </section>

      {/* Direct Infrastructure Cost Breakdown */}
      <section className="border-y border-neutral-200 bg-neutral-50 px-5 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className={notrixEyebrowClass}>Paid directly by you</p>
            <h2 className="mt-3 font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-4xl">
              Your AWS account and your AI provider. Zero markup.
            </h2>
            <p className="mt-4 text-base leading-7 text-neutral-600 sm:text-lg">
              Notrix never resells compute or model tokens. Everything runs inside infrastructure you own and pay for directly at cost.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {directCosts.map(({ icon: Icon, tag, title, body }) => (
              <article
                key={title}
                className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-secondary-700">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-600">
                      {tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-semibold text-primary-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="px-5 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-balance text-center text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-4xl">
            Questions about pricing
          </h2>
          <div className="mt-10 rounded-2xl border border-neutral-200 bg-white px-5 sm:px-8">
            <Accordion type="single" collapsible>
              {faqs.map(([question, answer], index) => (
                <AccordionItem
                  key={question}
                  value={`pricing-faq-${index}`}
                  className="border-neutral-200"
                >
                  <AccordionTrigger className="min-h-16 text-left text-base font-semibold text-primary-950 hover:no-underline">
                    {question}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-5 text-sm leading-6 text-neutral-600">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <NotrixFooter />
      <NotrixDemoDialog />
    </div>
  );
}
