import { forgotPasswordAction } from '@/app/auth-actions';
import { AuthForm } from '@/components/auth-form';
import { PageShell } from '@/components/page-shell';

export default function ForgotPasswordPage() {
  return <PageShell eyebrow="Password recovery" title="Request a secure reset link." description="Submit your verified account email to start the Supabase password recovery flow."><AuthForm mode="forgot" action={forgotPasswordAction} /></PageShell>;
}
