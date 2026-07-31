import Link from 'next/link';
const pages = ['auth-test','database-health','workspace-crud','project-crud','file-upload-test','subscription-test','razorpay-test','runtime-diagnostics'];
export default function Home(){return <main className="mx-auto max-w-4xl p-8"><h1 className="text-3xl font-bold">DocBit Phase 1 Developer Console</h1><p className="mt-3 text-slate-300">Internal authenticated backend verification entry points only.</p><ul className="mt-6 grid gap-3">{pages.map(p=><li key={p}><Link className="text-cyan-300 underline" href={`/${p}`}>{p}</Link></li>)}</ul></main>}
