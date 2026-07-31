import { ProtectedShell } from '@/components/protected-shell';
import { getCurrentProfileSummary } from '@/lib/services/profile-data';

export default async function AccountPage() {
  const { user, subscriptionCount } = await getCurrentProfileSummary();
  return <ProtectedShell title="Account" description="Secure account and subscription status connected to the Phase 1 backend."><dl className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-6"><div><dt className="text-sm text-slate-400">Account ID</dt><dd className="mt-1 break-all text-white">{user.id}</dd></div><div><dt className="text-sm text-slate-400">Subscription records</dt><dd className="mt-1 text-white">{subscriptionCount}</dd></div><div><dt className="text-sm text-slate-400">Session email</dt><dd className="mt-1 text-white">{user.email}</dd></div></dl></ProtectedShell>;
}
