import { resetPasswordAction } from '@/app/auth-actions';
import { AuthForm } from '@/components/auth-form';
import { PageShell } from '@/components/page-shell';

export default function ResetPasswordPage() {
  return <PageShell eyebrow="Password reset" title="Choose a strong new password." description="Update the authenticated recovery session with a password that satisfies the shared Phase 1 policy."><AuthForm mode="reset" action={resetPasswordAction} /></PageShell>;
}
