import { ProtectedShell } from '@/components/protected-shell';
import { getProjectSummaries } from '@/lib/services/profile-data';

export default async function ProjectsPage() {
  const memberships = await getProjectSummaries();
  return <ProtectedShell title="Projects" description="Projects visible through owner/editor membership and Row Level Security."><div className="grid gap-4">{memberships.length === 0 ? <p className="rounded-2xl border border-dashed border-white/15 p-6 text-slate-300">No project memberships yet.</p> : memberships.map((membership, index)=><article key={index} className="rounded-2xl border border-white/10 bg-white/5 p-5"><h2 className="text-xl font-semibold text-white">{membership.role}</h2><pre className="mt-3 overflow-auto rounded-xl bg-slate-950/80 p-4 text-xs text-slate-300">{JSON.stringify(membership.projects, null, 2)}</pre></article>)}</div></ProtectedShell>;
}
