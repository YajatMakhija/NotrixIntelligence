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
    id: 'slack-approved-doc',
    question: {
      kind: 'slack' as const,
      sender: 'Slack',
      channel: '#engineering',
      time: 'Team ask',
      text: 'Where is the latest production deployment checklist?',
    },
    answer: {
      text: 'Found the approved version in Notion. It replaced last month’s draft in Google Drive after your platform review.',
    },
    source: {
      title: 'Production Deployment Checklist',
      section: 'Notion · Approved version',
    },
  },
  {
    id: 'mcp-permissions',
    question: {
      kind: 'mcp' as const,
      sender: 'Claude / Cursor',
      channel: 'via MCP',
      time: 'Read-only',
      text: 'What did the team decide about customer data retention?',
    },
    answer: {
      text: 'Answered from your approved security policy, filtered to only the folders and channels this user can open.',
    },
    source: {
      title: 'Data Retention Policy',
      section: 'Google Drive · Verified policy',
    },
  },
  {
    id: 'clean-refusal',
    question: {
      kind: 'workspace' as const,
      sender: 'Notrix Web',
      channel: 'Workspace',
      time: 'Evidence check',
      text: 'Did we approve custom SLA terms during onboarding?',
    },
    answer: {
      text: 'No approved record found across Drive, Slack, or your CRM. Notrix refuses to guess when evidence is missing.',
    },
    source: {
      title: 'No matching source found',
      section: 'Refused cleanly · Zero hallucinations',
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
    before: 'Where is the latest ',
    emphasis: 'production deployment checklist',
    after: '?',
  },
  {
    avatar: '/static/images/notrix-logo.png',
    sender: 'Notrix',
    channel: 'APP',
    time: 'Notion · Approved',
    before: 'Found the ',
    emphasis: 'approved version in Notion',
    after: ', replacing last month’s draft.',
  },
  {
    avatar: '/static/images/notrix-logo.png',
    sender: 'Source',
    channel: 'Production Deployment Checklist',
    time: '',
    before: 'Notion · ',
    emphasis: 'Approved version',
    after: '',
  },
] as const;
