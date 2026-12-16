// The customer app (login, signup, dashboard).
export const notrixAppUrl = (
  process.env.NEXT_PUBLIC_NOTRIX_APP_URL ||
  'https://app.notrix.si'
).replace(/\/+$/, '');

export const notrixAppLoginUrl = `${notrixAppUrl}/login`;
export const notrixSignupUrl = `${notrixAppUrl}/signup`;
export const notrixCalendlyUrl =
  process.env.NEXT_PUBLIC_NOTRIX_CALENDLY_URL ||
  'https://calendly.com/yajatmakhijaofficial/30min';

export const notrixNavItems = [
  { label: 'Product', href: '/product' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Docs', href: 'https://docs.notrix.si' },
  { label: 'Security', href: '/security' },
] as const;

export const notrixConversationExamples = [
  {
    id: 'aws-custody',
    question: {
      kind: 'slack' as const,
      sender: 'Slack',
      channel: '#security',
      time: 'AWS VPC',
      text: 'Where are our documents and search index stored?',
    },
    answer: {
      text: 'Inside your own AWS VPC, encrypted with your KMS key. Zero content is stored by Notrix.',
    },
    source: {
      title: 'AWS BYOC Security Architecture',
      section: 'Section 2 — Private VPC & KMS-CMK',
    },
  },
  {
    id: 'mcp-acl',
    question: {
      kind: 'mcp' as const,
      sender: 'MCP Agent',
      channel: 'Claude · Cursor',
      time: '60s grant',
      text: 'Which records can an AI agent read through MCP?',
    },
    answer: {
      text: 'Only sources permitted by the token holder’s ACLs, enforced before retrieval.',
    },
    source: {
      title: 'Read-Only MCP Specification',
      section: 'Section 4 — Pre-retrieval ACL enforcement',
    },
  },
  {
    id: 'fenced-erasure',
    question: {
      kind: 'workspace' as const,
      sender: 'Workspace',
      channel: '#ops',
      time: 'Audit trail',
      text: 'What happens when we disconnect a source or delete data?',
    },
    answer: {
      text: 'Stored files, vectors, and links are purged from your AWS VPC with an erasure receipt.',
    },
    source: {
      title: 'Data Custody & Teardown Guide',
      section: 'Section 5 — Fenced subject erasure',
    },
  },
] as const;

const firstExample = notrixConversationExamples[0];

export const notrixConversations = [
  {
    avatar: '/static/images/integrations/slack.svg',
    sender: firstExample.question.sender,
    channel: firstExample.question.channel,
    time: firstExample.question.time,
    before: 'Where are our ',
    emphasis: 'documents and search index',
    after: ' stored?',
  },
  {
    avatar: '/static/images/notrix-logo.png',
    sender: 'Notrix',
    channel: 'APP',
    time: 'AWS VPC',
    before: 'Inside your own ',
    emphasis: 'AWS VPC',
    after: ', encrypted with your KMS key.',
  },
  {
    avatar: '/static/images/notrix-logo.png',
    sender: 'Source',
    channel: 'AWS BYOC Security Architecture',
    time: '',
    before: 'Section 2 — ',
    emphasis: 'Private VPC & KMS-CMK',
    after: '',
  },
] as const;
