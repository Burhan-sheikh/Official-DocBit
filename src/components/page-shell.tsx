import Link from 'next/link';
import type { ReactNode } from 'react';

const navItems = [
  { href: '/about', label: 'About' },
  { href: '/login', label: 'Sign in' },
  { href: '/signup', label: 'Create account' },
];

export function PageShell({ children, eyebrow, title, description }: { children: ReactNode; eyebrow: string; title: string; description: string }) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.22),_transparent_34%),linear-gradient(135deg,_#020617_0%,_#0f172a_55%,_#111827_100%)] text-slate-100">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-white">DocBit</Link>
        <div className="flex items-center gap-4 text-sm text-slate-300">
          {navItems.map((item) => <Link key={item.href} className="transition hover:text-cyan-200" href={item.href}>{item.label}</Link>)}
        </div>
      </nav>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[1fr_440px] lg:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{description}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur">{children}</div>
      </section>
    </main>
  );
}
