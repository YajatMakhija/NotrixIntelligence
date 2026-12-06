import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Cloud,
  Cpu,
  Database,
  FileCheck2,
  HardDrive,
  KeyRound,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import {
  SiConfluence,
  SiConfluenceHex,
  SiGithub,
  SiGithubHex,
  SiGoogledrive,
  SiGoogledriveHex,
  SiJira,
  SiJiraHex,
  SiNotion,
  SiNotionHex,
} from '@icons-pack/react-simple-icons';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/shared/ui/accordion';
import { NotrixByocSection } from '@/components/notrix/NotrixByocSection';
import { NotrixCapabilitiesSection } from '@/components/notrix/NotrixCapabilitiesSection';
import { NotrixMemorySection } from '@/components/notrix/NotrixMemorySection';
import { NotrixReveal } from '@/components/notrix/NotrixReveal';

const faqs = [
  [
    'How do we get started?',
    'Create an account at app.notrix.si with Google or your work email. Your administrator then installs Notrix in your AWS account from the dashboard and connects Slack. Want a guided start? Book a short call and we agree one team, one set of questions and a success measure up front.',
  ],
  [
    'Which sources can we connect?',
    'Slack, Google Drive, Notion, GitHub, Jira, Linear, Confluence, HubSpot, Salesforce and Zendesk, plus PDF, Office and Markdown file uploads. Your AI agents can also use Notrix memory through MCP.',
  ],
  [
    'Where is our knowledge stored?',
    'In your own AWS account, in the region you choose. Your files, search index and memory are private and encrypted with a key you own. Notrix keeps only sign-in, workspace and installation status records.',
  ],
  [
    'Who can access our information?',
    'Source permissions are captured during ingestion and travel with the content. Retrieval is scoped to the asking user’s access, with role controls and audit logs for retrievals and agent runs.',
  ],
  [
    'Which AI providers are involved?',
    'By default, Amazon Bedrock inside your own AWS account, so nothing extra to sign up for. You can switch to your own Anthropic or OpenAI key at any time. Calls are made from your AWS account and billed to you. Your content is never sent to Notrix for processing.',
  ],
  [
    'Can we disconnect and delete our data?',
    'Yes. Deleting a source removes its stored files and search data. Disconnecting Slack removes the indexed Slack data and the bot token from your account. Because everything runs in your AWS account, you can also delete the whole installation yourself.',
  ],
] as const;

// Outcome-level description of the customer installation. Keep service names and internals out (IP).
const awsResources = [
  [
    Database,
    'Private knowledge store',
    'Your search index and memory, with no public access.',
  ],
  [
    HardDrive,
    'Encrypted file storage',
    'Encrypted with a key that lives in your account.',
  ],
  [
    Cpu,
    'Your choice of AI',
    'Amazon Bedrock in your account by default, or your own Anthropic or OpenAI key.',
  ],
  [
    Server,
    'Protected application',
    'Runs privately in your account, behind a web firewall.',
  ],
  [
    Workflow,
    'Reliable background work',
    'Failed work is retried automatically and never silently lost.',
  ],
  [
    KeyRound,
    'Your secrets',
    'Connection tokens are kept in your account, never at Notrix.',
  ],
] as const;

const integrations = [
  {
    name: 'Slack',
    purpose: 'Cited answers & threads',
    icon: (
      <Image
        src="/static/images/integrations/slack.svg"
        alt=""
        width={28}
        height={28}
        className="size-6"
      />
    ),
  },
  {
    name: 'Google Drive',
    purpose: 'Docs, Sheets & PDFs',
    icon: <SiGoogledrive color={SiGoogledriveHex} className="size-6" />,
  },
  {
    name: 'Notion',
    purpose: 'Pages & team wikis',
    icon: <SiNotion color={SiNotionHex} className="size-6 dark:invert" />,
  },
  {
    name: 'Confluence',
    purpose: 'Team spaces & specs',
    icon: <SiConfluence color={SiConfluenceHex} className="size-6" />,
  },
  {
    name: 'Jira',
    purpose: 'Issues & live context',
    icon: <SiJira color={SiJiraHex} className="size-6" />,
  },
  {
    name: 'GitHub',
    purpose: 'Repos, issues & PRs',
    icon: <SiGithub color={SiGithubHex} className="size-6 dark:invert" />,
  },
  {
    name: 'Linear',
    purpose: 'Projects & cycles',
    icon: (
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
        <path
          d="M2.6 13.7a9.6 9.6 0 0 0 7.7 7.7L2.6 13.7Zm-.5-2.9 11.1 11.1c.7-.1 1.4-.4 2-.7L2.8 8.8c-.3.6-.6 1.3-.7 2Zm1.7-4 13.4 13.4c.5-.4 1-.9 1.4-1.4L5.2 5.4c-.5.4-1 .9-1.4 1.4ZM7 4.1 19.9 17c1.2-1.8 1.9-3.9 1.9-6.2A9.8 9.8 0 0 0 12 1a9.7 9.7 0 0 0-5 3.1Z"
          fill="#5E6AD2"
        />
      </svg>
    ),
  },
  {
    name: 'HubSpot',
    purpose: 'Deals & CRM notes',
    icon: (
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
        <path
          d="M17.6 9.2V6.6a1.9 1.9 0 1 0-1.8 0v2.6a4.7 4.7 0 0 0-2.3 1L8.4 6.3a2.2 2.2 0 1 0-1.1 1.5l5 3.8a4.7 4.7 0 0 0 .1 3.7l-1.9 1.9a2 2 0 1 0 1.3 1.3l1.9-1.9a4.7 4.7 0 1 0 3.9-7.4Zm-.9 6.6a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Z"
          fill="#FF7A59"
        />
      </svg>
    ),
  },
  {
    name: 'Salesforce',
    purpose: 'Accounts & cases',
    icon: (
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
        <path
          d="M9.9 5.5a4.5 4.5 0 0 1 4.1 2.6 3.7 3.7 0 0 1 5.1 3.4 3.3 3.3 0 0 1-.4 6.6H6.1a3.6 3.6 0 0 1-.8-7.1 4.3 4.3 0 0 1 4.6-5.5Z"
          fill="#00A1E0"
        />
      </svg>
    ),
  },
  {
    name: 'Zendesk',
    purpose: 'Help Center & tickets',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-6 shrink-0 text-[#03363D] dark:text-[#16C784]"
        aria-hidden="true"
      >
        <path
          d="M11 8.5V19H2.5L11 8.5Zm0-3.5a4.25 4.25 0 0 1-8.5 0H11Zm2 10.5V5h8.5L13 15.5Zm0 3.5a4.25 4.25 0 0 1 8.5 0H13Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
] as const;

export function NotrixHomeSections() {
  return (
    <>
      <NotrixReveal>
        <NotrixByocSection />
      </NotrixReveal>

      <NotrixReveal>
        <NotrixCapabilitiesSection />
      </NotrixReveal>

      <NotrixReveal>
        <NotrixMemorySection />
      </NotrixReveal>

      <section
        id="how-it-works"
        className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20"
      >
        <NotrixReveal className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-700">
              How it works
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.015em] text-primary-950 sm:text-5xl">
              From scattered knowledge to shared understanding.
            </h2>
            <p className="mt-4 text-base leading-7 text-neutral-600 sm:text-lg">
              Deploy inside your AWS account, connect your tools with source permissions intact, and get cited answers across Slack and AI agents.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {/* Step 01 */}
            <NotrixReveal delay={0}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary-700">
                      Step 01
                    </span>
                    <Cloud className="size-4 text-neutral-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-primary-950">
                    Deploy in your AWS VPC
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    Launch the private data plane in your own AWS account in two CloudFormation steps.
                  </p>
                </div>
                <div className="mt-6 space-y-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 font-mono text-[11px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-neutral-500">Stack</span>
                    <span className="font-medium text-neutral-900">notrix-vpc-prod</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-neutral-500">Encryption</span>
                    <span className="font-medium text-neutral-900">Customer KMS-CMK</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-neutral-500">Network</span>
                    <span className="font-medium text-neutral-900">Isolated private subnets</span>
                  </div>
                </div>
              </article>
            </NotrixReveal>

            {/* Step 02 */}
            <NotrixReveal delay={0.06}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary-700">
                      Step 02
                    </span>
                    <KeyRound className="size-4 text-neutral-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-primary-950">
                    Sync tools with permissions
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    Source access rules are captured at ingestion and enforced on every retrieval.
                  </p>
                </div>
                <div className="mt-6 space-y-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[11px] text-neutral-700">#sales · Slack</span>
                    <span className="shrink-0 rounded border border-secondary-200 bg-secondary-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-secondary-800">
                      Shared
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[11px] text-neutral-700">Q4 Pricing Memo.pdf</span>
                    <span className="shrink-0 rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-neutral-700">
                      Team
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[11px] text-neutral-700">Board Deck 2026</span>
                    <span className="shrink-0 rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300">
                      Owner-only
                    </span>
                  </div>
                </div>
              </article>
            </NotrixReveal>

            {/* Step 03 */}
            <NotrixReveal delay={0.1}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary-700">
                      Step 03
                    </span>
                    <FileCheck2 className="size-4 text-neutral-400" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-primary-950">
                    Ask &amp; verify every citation
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    Get a direct answer in Slack, the web app, or MCP — linked to the exact source passage.
                  </p>
                </div>
                <div className="mt-6 space-y-2 rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs">
                  <p className="font-medium text-neutral-500">“Acme renewal floor price?”</p>
                  <p className="font-semibold text-primary-950">
                    $82,000 ACV, priority support included
                  </p>
                  <p className="inline-flex rounded border border-secondary-200 bg-secondary-50 px-2 py-0.5 font-mono text-[10.5px] font-medium text-secondary-800">
                    [1] Signed Agreement · Sec 4
                  </p>
                </div>
              </article>
            </NotrixReveal>
          </div>
        </NotrixReveal>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50/85 px-5 py-16 sm:px-6 sm:py-20">
        <NotrixReveal className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.015em] text-primary-950 sm:text-5xl">
                Start where your team already works.
              </h2>
              <p className="mt-5 text-base leading-7 text-neutral-600 sm:text-lg">
                First-party connectors bring company context into one
                permission-aware knowledge layer.
              </p>
            </div>
            <Link
              href="/product"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-950 underline decoration-secondary-300 underline-offset-4 hover:decoration-secondary-600"
            >
              View the product{' '}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {integrations.map((integration, index) => (
              <NotrixReveal key={integration.name} delay={index * 0.04} y={8}>
              <article className="flex h-full min-w-0 items-center gap-2.5 rounded-xl border border-neutral-200/90 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-150 hover:border-neutral-300 hover:bg-neutral-50/70">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-neutral-50 ring-1 ring-neutral-200/80">
                  {integration.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-primary-950">
                    {integration.name}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-neutral-500">
                    {integration.purpose}
                  </p>
                </div>
              </article>
              </NotrixReveal>
            ))}
          </div>
          <div className="mt-5 inline-flex max-w-full items-center gap-2.5 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-xs text-neutral-600 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:text-sm">
            <span className="size-1.5 shrink-0 rounded-full bg-secondary-600" aria-hidden="true" />
            <span>
              Also supports PDF (up to 100 MB), Word, PowerPoint, Excel &amp; Markdown uploads — plus read-only MCP for Claude Desktop, Cursor, and internal AI agents.
            </span>
          </div>
        </NotrixReveal>
      </section>

      <section
        id="aws"
        className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20"
      >
        <NotrixReveal className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-700">
              Runs in your AWS account
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.015em] text-primary-950 sm:text-5xl">
              Your knowledge never leaves your cloud.
            </h2>
            <p className="mt-5 text-base leading-7 text-neutral-600 sm:text-lg">
              Notrix installs a private knowledge application inside your own
              AWS account in a few clicks. Your documents, search index and
              memory stay there. Notrix only runs sign-in and setup.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
            <article className="rounded-3xl border border-neutral-200 bg-neutral-50 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-white text-secondary-800 ring-1 ring-neutral-200">
                  <Cloud className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-primary-950">
                    Your AWS account
                  </h3>
                  <p className="text-xs text-neutral-500">
                    You own it, you can inspect it, you can delete it.
                  </p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {awsResources.map(([Icon, title, body]) => {
                  const ResourceIcon = Icon as typeof Cloud;
                  return (
                    <div
                      key={title as string}
                      className="rounded-xl border border-neutral-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-neutral-300"
                    >
                      <div className="flex items-center gap-2">
                        <ResourceIcon
                          className="size-4 text-secondary-700"
                          aria-hidden="true"
                        />
                        <h4 className="text-sm font-semibold text-primary-950">
                          {title as string}
                        </h4>
                      </div>
                      <p className="mt-2 text-xs leading-5 text-neutral-600">
                        {body as string}
                      </p>
                    </div>
                  );
                })}
              </div>
            </article>

            <div className="flex flex-col gap-4">
              <article className="rounded-3xl border border-neutral-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl notrix-light bg-[linear-gradient(135deg,#3157e8,#3b82f6)] text-white">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold text-primary-950">
                    Notrix account
                  </h3>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-neutral-600">
                  {[
                    'Sign-in and your workspace record',
                    'Setup steps and installation status',
                    'Short-lived, signed access to your installation',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-secondary-700"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="flex-1 rounded-3xl notrix-light bg-[linear-gradient(135deg,#172554,#1E3A8A_55%,#2563EB)] p-5 text-white sm:p-7">
                <h3 className="font-semibold">What Notrix can see</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-neutral-200">
                  <li>
                    The status of the one stack you installed, through a
                    read-only role you create and can remove at any time.
                  </li>
                  <li>
                    Every request into your installation carries a signed
                    grant that expires after 60 seconds.
                  </li>
                  <li>
                    Slack events pass briefly through Notrix on their way to
                    your account. They are not stored there.
                  </li>
                </ul>
              </article>
            </div>
          </div>

          <Link
            href="/security"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary-950 underline decoration-secondary-300 underline-offset-4 hover:decoration-secondary-600"
          >
            Read the security details{' '}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </NotrixReveal>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50/85 px-5 py-16 sm:px-6 sm:py-20">
        <NotrixReveal className="mx-auto max-w-3xl">
          <h2 className="text-balance text-center text-3xl font-semibold tracking-[-0.015em] text-primary-950 sm:text-5xl">
            A few things you might be wondering.
          </h2>
          <div className="mt-10 rounded-2xl border border-neutral-200/90 bg-white px-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:px-8">
          <Accordion type="single" collapsible>
            {faqs.map(([question, answer], index) => (
              <AccordionItem
                key={question}
                value={`faq-${index}`}
                className="border-neutral-200"
              >
                <AccordionTrigger className="min-h-16 text-left text-base font-semibold text-primary-950 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500 focus-visible:ring-offset-2">
                  {question}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-5 text-sm leading-6 text-neutral-600">
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          </div>
        </NotrixReveal>
      </section>
    </>
  );
}
