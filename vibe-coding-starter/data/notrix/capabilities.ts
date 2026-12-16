export const capabilities = [
  {
    id: 'find',
    facts: [
      ['Retrieval', 'Hybrid pgvector + full-text search'],
      ['Access control', 'Source ACLs enforced on every query'],
      ['Boundary', 'Runs strictly inside your AWS VPC'],
    ],
    label: 'Permission-aware retrieval',
    title: 'Find the right record without knowing where it lives.',
    description:
      'Search across documents, tickets, wikis, and Slack threads in one index inside your AWS account while preserving each source’s access permissions.',
  },
  {
    id: 'history',
    facts: [
      ['Lifecycle', 'Draft signal → Owner review → Approved memory'],
      ['Conflicts', 'Contradictions flagged instead of silently overwritten'],
      ['Audit trail', 'Append-only revision history with timestamps'],
    ],
    label: 'Revision & conflict tracking',
    title: 'Distinguish a working discussion from an approved record.',
    description:
      'Track how knowledge evolves across tools. When sources disagree or change, Notrix surfaces the conflict and preserves prior revisions.',
  },
  {
    id: 'evidence',
    facts: [
      ['Citations', 'Exact verbatim passage + source link'],
      ['Recheck', 'Verifies source still exists and is allowed'],
      ['Guardrail', 'Refuses to guess when evidence is missing'],
    ],
    label: 'Source-grounded citations',
    title: 'Trace every answer directly to its supporting passage.',
    description:
      'Every statement links back to the exact passage, document, and date it came from — so teams and AI agents can verify before acting.',
  },
] as const;

export const companyRecords = [
  {
    id: 'proposal',
    title: 'Ingested source document',
    source: 'Google Drive · Notion · Confluence',
    date: 'Stage 01',
    status: 'Indexed source',
    heading: 'Chunked & encrypted inside your VPC',
    excerpt:
      'Connected files and wiki pages are indexed in your private RDS PostgreSQL + pgvector store with your AWS KMS key.',
    detail:
      'Source permissions and folder scopes are stored alongside every chunk so retrieval filters out unauthorized content before ranking.',
    amount: 'KMS-CMK',
  },
  {
    id: 'discussion',
    title: 'Conversation & ticket signal',
    source: 'Slack · Jira · Linear · GitHub',
    date: 'Stage 02',
    status: 'Pending review',
    heading: 'Candidate memory & conflict check',
    excerpt:
      'Relevant thread updates and ticket changes are extracted as proposed memories and checked against existing approved records.',
    detail:
      'Unapproved discussions remain marked as working context and never silently overwrite an approved company record.',
    amount: 'Review gate',
  },
  {
    id: 'agreement',
    title: 'Approved company memory',
    source: 'Customer AWS VPC · RDS',
    date: 'Stage 03',
    status: 'Approved record',
    heading: 'Governed memory with verbatim citation',
    excerpt:
      'Once an owner approves a memory, it is versioned with its exact source passage and served to Web, Slack, and read-only MCP clients.',
    detail:
      'If the underlying source changes or is deleted, Notrix flags the memory as stale and routes it back to the owner.',
    amount: 'Cited · v1',
  },
] as const;
