import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import DashboardClient from './dashboard-client';
import { Suspense } from 'react';
import { AuthUser } from '@/types/auth';

async function DashboardContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || (session.user as AuthUser).role !== 'admin') {
    redirect('/login');
  }

  return <DashboardClient />;
}

export default function Page() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading Dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
