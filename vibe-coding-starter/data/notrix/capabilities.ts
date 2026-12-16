export const capabilities = [
  {
    id: 'find',
    facts: [
      ['Search', 'Combines meaning and exact keyword matching'],
      ['Permissions', 'Matches each person’s access in every tool'],
      ['Privacy', 'Indexed and queried inside your AWS account'],
    ],
    label: 'Find the right answer',
    title: 'Ask once without hunting across five apps.',
    description:
      'Search documents, wikis, tickets, and Slack threads in one place. Everyone only sees results from files and channels they already have permission to open.',
  },
  {
    id: 'history',
    facts: [
      ['Review flow', 'Draft signal → Owner review → Approved memory'],
      ['Conflicts', 'Flags disagreements instead of silently overwriting'],
      ['History', 'Keeps every past version with dates and sources'],
    ],
    label: 'See what changed',
    title: 'Know what is final and what was just a draft.',
    description:
      'Teams debate in Slack before finalizing a doc. Notrix separates working discussions from approved decisions so old drafts never mislead your team.',
  },
  {
    id: 'evidence',
    facts: [
      ['Citations', 'Direct quote and link to the source document'],
      ['Live checks', 'Confirms the source still exists and is permitted'],
      ['No guessing', 'Refuses cleanly when no evidence is found'],
    ],
    label: 'Verify the source',
    title: 'Check the exact quote before you act.',
    description:
      'Every answer links straight to the supporting passage and original document. If nothing in your workspace backs it up, Notrix says so instead of guessing.',
  },
] as const;

export const companyRecords = [
  {
    id: 'proposal',
    title: 'Early retention draft',
    source: 'Google Drive',
    date: 'Superseded',
    status: 'Replaced',
    heading: 'Kept in history, ranked below the current policy',
    excerpt:
      'Older drafts stay searchable for audit history, while Notrix marks them as superseded so nobody acts on outdated information.',
    detail:
      'Every revision keeps its original permissions, timestamp, and link back to the source file.',
    amount: 'Superseded',
  },
  {
    id: 'discussion',
    title: 'Policy review thread in #security',
    source: 'Slack',
    date: 'Earlier discussion',
    status: 'Unapproved draft',
    heading: 'Captured as context, never treated as final',
    excerpt:
      'Side discussions in Slack and ticket comments stay marked as working context so a casual message never overrides an approved policy.',
    detail:
      'When a thread proposes changing an existing decision, Notrix flags the conflict and asks an owner to review it.',
    amount: 'In review',
  },
  {
    id: 'agreement',
    title: 'Data Retention Policy — Final',
    source: 'Google Drive',
    date: 'Current version',
    status: 'Approved memory',
    heading: 'Exact passage from your approved policy',
    excerpt:
      'Approved by an owner and linked directly to the live document. Served first to your team in Slack, on the web, and to AI agents over MCP.',
    detail:
      'If the underlying file changes or is deleted, Notrix marks this memory as out of date and notifies its owner.',
    amount: 'Current',
  },
] as const;
