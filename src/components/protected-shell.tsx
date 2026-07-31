import Link from 'next/link';
import type { ReactNode } from 'react';
import { signOutAction } from '@/app/auth-actions';

const nav = [{href:'/dashboard',label:'Dashboard'},{href:'/workspaces',label:'Workspaces'},{href:'/projects',label:'Projects'},{href:'/account',label:'Account'},{href:'/profile',label:'Profile'}];

export function ProtectedShell({ children, title, description }: { children: ReactNode; title: string; description: string }) {
  return <main className="min-h-screen bg-slate-950 text-slate-100"><aside className="border-b border-white/10 bg-slate-900/80"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4"><Link href="/dashboard" className="text-lg font-semibold text-white">DocBit</Link><nav className="flex flex-wrap gap-3 text-sm text-slate-300">{nav.map(item=><Link className="rounded-full px-3 py-1 transition hover:bg-white/10 hover:text-white" key={item.href} href={item.href}>{item.label}</Link>)}</nav><form action={signOutAction}><button className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-300 hover:text-cyan-200" type="submit">Sign out</button></form></div></aside><section className="mx-auto max-w-7xl px-6 py-10"><p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">DocBit</p><h1 className="mt-3 text-3xl font-bold text-white">{title}</h1><p className="mt-3 max-w-3xl text-slate-300">{description}</p><div className="mt-8">{children}</div></section></main>;
}
