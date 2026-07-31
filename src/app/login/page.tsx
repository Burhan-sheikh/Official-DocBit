import { signInAction } from '@/app/auth-actions';
import { AuthForm } from '@/components/auth-form';
import { PageShell } from '@/components/page-shell';

export default function LoginPage() {
  return <PageShell eyebrow="Secure access" title="Sign in to your DocBit workspace." description="Authenticate with Supabase email/password and continue into protected project workspaces."><AuthForm mode="login" action={signInAction} /></PageShell>;
}
