import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import DashboardClient from './dashboard-client';

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || (session.user as any).role !== 'admin') {
    redirect('/login');
  }

  return <DashboardClient />;
}
