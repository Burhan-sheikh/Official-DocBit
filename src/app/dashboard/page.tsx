import Link from 'next/link';
import { ProtectedShell } from '@/components/protected-shell';
import { getCurrentProfileSummary } from '@/lib/services/profile-data';

export default async function DashboardPage() {
  const { user, profile, workspaceCount, subscriptionCount } = await getCurrentProfileSummary();
  const cards = [{label:'Workspaces',value:workspaceCount,href:'/workspaces'},{label:'Subscriptions',value:subscriptionCount,href:'/account'},{label:'Email',value:profile?.email ?? user.email ?? 'Unknown',href:'/profile'}];
  return <ProtectedShell title="Dashboard" description="A backend-connected overview of your authenticated DocBit account."><div className="grid gap-4 md:grid-cols-3">{cards.map(card=><Link href={card.href} key={card.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-300/60"><p className="text-sm text-slate-400">{card.label}</p><p className="mt-2 text-2xl font-semibold text-white">{card.value}</p></Link>)}</div></ProtectedShell>;
}
