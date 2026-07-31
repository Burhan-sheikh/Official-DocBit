import { PageShell } from '@/components/page-shell';

const pillars = ['Private workspaces', 'Project-based files', 'Password-protected sharing', 'Backend-enforced permissions'];

export default function AboutPage() {
  return (
    <PageShell eyebrow="About DocBit" title="A secure project workspace for digital resources." description="DocBit organizes documents, presentations, media, design assets, and other files under accounts, workspaces, and projects. Phase 1 provides the stable backend foundation for future product experiences.">
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Phase 1 foundation</h2>
        <p className="text-sm leading-6 text-slate-300">This page is intentionally lightweight. It communicates the product structure without adding marketing-site scope or Phase 2 functionality.</p>
        <ul className="grid gap-3">
          {pillars.map((pillar) => <li key={pillar} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-200">{pillar}</li>)}
        </ul>
      </div>
    </PageShell>
  );
}
