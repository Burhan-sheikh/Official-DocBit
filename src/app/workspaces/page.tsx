import { ProtectedShell } from '@/components/protected-shell';
import { getWorkspaceSummaries } from '@/lib/services/profile-data';

export default async function WorkspacesPage() {
  const workspaces = await getWorkspaceSummaries();
  return <ProtectedShell title="Workspaces" description="Private workspaces owned by the authenticated account."><div className="grid gap-4">{workspaces.length === 0 ? <p className="rounded-2xl border border-dashed border-white/15 p-6 text-slate-300">No workspaces yet. Workspace creation remains backend-enforced by subscription limits.</p> : workspaces.map(workspace=><article key={workspace.id} className="rounded-2xl border border-white/10 bg-white/5 p-5"><h2 className="text-xl font-semibold text-white">{workspace.name}</h2><p className="text-sm text-slate-400">/{workspace.slug}</p><p className="mt-3 text-xs text-slate-500">Updated {new Date(workspace.updated_at).toLocaleString()}</p></article>)}</div></ProtectedShell>;
}
