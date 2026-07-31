import { ProtectedShell } from '@/components/protected-shell';
import { getCurrentProfileSummary } from '@/lib/services/profile-data';

export default async function ProfilePage() {
  const { profile, user } = await getCurrentProfileSummary();
  return <ProtectedShell title="Profile" description="Profile data created for the authenticated user and read from the backend profiles table."><div className="rounded-2xl border border-white/10 bg-white/5 p-6"><h2 className="text-2xl font-semibold text-white">{profile?.full_name ?? 'Unnamed profile'}</h2><p className="mt-2 text-slate-300">{profile?.email ?? user.email}</p><p className="mt-4 text-sm text-slate-500">Created {profile?.created_at ? new Date(profile.created_at).toLocaleString() : 'after email verification'}</p></div></ProtectedShell>;
}
