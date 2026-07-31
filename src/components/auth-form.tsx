import Link from 'next/link';
import type { ComponentProps } from 'react';

type AuthMode = 'login' | 'signup' | 'forgot' | 'reset';

export function AuthForm({ mode, action }: { mode: AuthMode; action: ComponentProps<'form'>['action'] }) {
  const isLogin = mode === 'login';
  const isSignup = mode === 'signup';
  const isForgot = mode === 'forgot';
  return (
    <form action={action} className="space-y-5" aria-label={`${mode} form`}>
      <div>
        <h2 className="text-2xl font-semibold text-white">{isLogin ? 'Welcome back' : isSignup ? 'Start securely' : isForgot ? 'Recover access' : 'Set a new password'}</h2>
        <p className="mt-2 text-sm text-slate-300">This production-ready basic page submits to server actions backed by Supabase Auth and shared validation.</p>
      </div>
      {(isSignup || isLogin || isForgot) && <label className="block text-sm font-medium text-slate-200">Email<input name="email" required className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-cyan-300 transition focus:ring-2" type="email" placeholder="you@example.com" /></label>}
      {(isSignup || isLogin || mode === 'reset') && <label className="block text-sm font-medium text-slate-200">Password<input name="password" required minLength={12} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-cyan-300 transition focus:ring-2" type="password" placeholder="••••••••••••" /></label>}
      {mode === 'reset' && <label className="block text-sm font-medium text-slate-200">Confirm password<input name="confirmPassword" required minLength={12} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-cyan-300 transition focus:ring-2" type="password" placeholder="••••••••••••" /></label>}
      <button className="w-full rounded-xl bg-cyan-300 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200" type="submit">{isLogin ? 'Sign in' : isSignup ? 'Create account' : isForgot ? 'Send reset link' : 'Update password'}</button>
      <div className="flex flex-wrap justify-between gap-3 text-sm text-cyan-200">
        {!isLogin && <Link href="/login">Already have an account?</Link>}
        {!isSignup && <Link href="/signup">Create account</Link>}
        {!isForgot && <Link href="/forgot-password">Forgot password?</Link>}
      </div>
    </form>
  );
}
