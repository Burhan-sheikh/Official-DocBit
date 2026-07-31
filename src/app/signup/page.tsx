import { signUpAction } from '@/app/auth-actions';
import { AuthForm } from '@/components/auth-form';
import { PageShell } from '@/components/page-shell';

export default function SignupPage() {
  return <PageShell eyebrow="Account setup" title="Create a secure DocBit account." description="Create a verified Supabase Auth account using the same validation rules enforced across Phase 1."><AuthForm mode="signup" action={signUpAction} /></PageShell>;
}
