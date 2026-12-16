import type { Metadata } from 'next';
import { NotrixDashboard } from '@/components/notrix/dashboard/NotrixDashboard';

export const metadata: Metadata = {
  title: 'Dashboard',
  description:
    'Manage your Notrix Company Brain workspace, sources, and environment.',
};

export default function DashboardPage() {
  return <NotrixDashboard />;
}
