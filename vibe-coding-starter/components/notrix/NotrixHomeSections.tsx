import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Cloud,
  Cpu,
  Database,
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
    'Create a workspace at app.notrix.si with Google or your work email, deploy Notrix into your AWS account from the guided dashboard, and connect Slack or Google Drive. Prefer a guided rollout? Book a short call and we will set up your first team and test questions together.',
  ],
  [
    'Which tools can we connect?',
    'Slack, Google Drive, Notion, Confluence, Jira, GitHub, Linear, HubSpot, Salesforce, Zendesk, Outlook, and Microsoft Teams, plus PDF (up to 100 MB), Word, PowerPoint, Excel, and Markdown uploads. Claude Desktop, Cursor, and Codex can also query approved memory over read-only MCP.',
  ],
  [
    'Where is our company data stored?',
    'Inside your own AWS account, in the region you pick. Your files, search index, memories, and connector tokens are private and encrypted with your own key. Notrix only stores sign-in details and workspace installation status.',
  ],
  [
    'Who can see what when they ask a question?',
    'Notrix imports each folder, channel, and repository’s access rules when indexing. Every search on the web, in Slack, or through MCP is filtered to what the asking user already has permission to view.',
  ],
  [
    'Which AI models can we use?',
    'By default, Notrix calls Amazon Bedrock inside your own AWS account so there is nothing extra to set up. You can also connect your own Anthropic or OpenAI API key anytime. Your data is never sent through Notrix to an AI model.',
  ],
  [
    'Can we disconnect sources or delete everything?',
    'Yes. Disconnecting a tool removes its stored files, search chunks, and credentials from your AWS account. Because the whole environment runs inside your AWS account, you can also delete the entire installation anytime.',
  ],
] as const;

// Plain-English breakdown of the AWS installation vs. Notrix's minimal control plane.
const awsResources = [
  [
    Database,
    'Private database & index',
    'Stores your search index and company memory with no public internet exposure.',
  ],
  [
    HardDrive,
    'Your own encryption key',
    'Files and records are encrypted with a key created and controlled in your AWS account.',
  ],
  [
    Cpu,
    'Your choice of AI models',
    'Uses Amazon Bedrock inside your account by default, or your own Anthropic or OpenAI API key.',
  ],
  [
    Server,
    'Protected private app',
    'Runs behind a web firewall in your own VPC so traffic stays locked down.',
  ],
  [
    Workflow,
    'Resilient sync workers',
    'Syncs updates in the background and retries automatically if a source API blips.',
  ],
  [
    KeyRound,
    'Secrets never leave AWS',
    'Slack, Drive, and connector tokens live in your AWS Secrets Manager, never on Notrix servers.',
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
  {
    name: 'Outlook',
    purpose: 'Mailboxes & threads',
    icon: (
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="#0078D4" />
        <path
          d="M4 7.5 12 13l8-5.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Microsoft Teams',
    purpose: 'Channels & chats',
    icon: (
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden="true">
        <circle cx="15.5" cy="7.5" r="2.5" fill="#5059C9" />
        <path
          d="M12.5 11.5h5a2 2 0 0 1 2 2v3.5a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3v-5.5Z"
          fill="#5059C9"
        />
        <rect x="4" y="6.5" width="10" height="10" rx="1.8" fill="#7B83EB" />
        <path d="M6.8 9.8h4.4M9 9.8v4.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

export function NotrixHomeSections() {
  return (
    <>
      <NotrixReveal>
        <NotrixCapabilitiesSection />
      </NotrixReveal>

      <NotrixReveal>
        <NotrixMemorySection />
      </NotrixReveal>

      <section className="border-y border-neutral-200 bg-neutral-50/85 px-5 py-16 sm:px-6 sm:py-20">
        <NotrixReveal className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-5xl">
                Connect the tools your team already uses.
              </h2>
              <p className="mt-5 text-base leading-7 text-neutral-600 sm:text-lg">
                No migrating docs or changing how people work. Connect 12
                workplace tools, upload files directly, and let AI agents read
                approved memory through MCP.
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

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
              Also supports PDF (up to 100 MB), Word, PowerPoint, Excel, and Markdown uploads, plus read-only MCP for Claude Desktop, Cursor, and Codex.
            </span>
          </div>
        </NotrixReveal>
      </section>

      <NotrixReveal>
        <NotrixByocSection />
      </NotrixReveal>

      <section
        id="aws"
        className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20"
      >
        <NotrixReveal className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-700">
              Under the hood
            </p>
            <h2 className="mt-4 font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-5xl">
              Exactly what runs in your AWS account, and what Notrix sees.
            </h2>
            <p className="mt-5 text-base leading-7 text-neutral-600 sm:text-lg">
              No black boxes. Here is the exact split between the private
              environment you own and the lightweight sign-in service Notrix
              operates.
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
                    What runs in your AWS account
                  </h3>
                  <p className="text-xs text-neutral-500">
                    You own every resource, can audit it, and can delete it anytime.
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
                    What Notrix handles
                  </h3>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-neutral-600">
                  {[
                    'Sign-in and workspace login',
                    'Guided installation and health checks',
                    'Short-lived signed access grants (60 seconds)',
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
                <h3 className="font-semibold">What Notrix can and cannot see</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-neutral-200">
                  <li>
                    We only see installation health through a read-only role you
                    can revoke at any time.
                  </li>
                  <li>
                    Every request from the dashboard uses a signed grant that
                    expires after 60 seconds.
                  </li>
                  <li>
                    We never store your documents, Slack messages, prompts, or
                    answers.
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
          <h2 className="font-serif text-balance text-center text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-primary-950 sm:text-5xl">
            Questions teams ask before getting started.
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
