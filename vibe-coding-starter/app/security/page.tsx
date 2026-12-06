import type { Metadata } from 'next';

import { NotrixSecurityPage } from '@/components/notrix/NotrixSecurityPage';

export const metadata: Metadata = {
  title: 'Security',
  description:
    'How Notrix handles company knowledge, access, and customer control inside your own AWS account.',
};

export default function SecurityPage() {
  return <NotrixSecurityPage />;
}
