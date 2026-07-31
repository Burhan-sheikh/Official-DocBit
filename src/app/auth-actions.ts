'use server';

import { redirect } from 'next/navigation';
import { getServerAuthClient } from '@/lib/services/auth';
import { email, password } from '@/lib/validations/core';

function formString(formData: FormData, key: string) { return String(formData.get(key) ?? ''); }

export async function signInAction(formData: FormData) {
  const supabase = await getServerAuthClient();
  const credentials = { email: email.parse(formString(formData, 'email')), password: formString(formData, 'password') };
  const { error } = await supabase.auth.signInWithPassword(credentials);
  if (error) redirect('/login?error=invalid-credentials');
  redirect('/dashboard');
}

export async function signUpAction(formData: FormData) {
  const supabase = await getServerAuthClient();
  const credentials = { email: email.parse(formString(formData, 'email')), password: password.parse(formString(formData, 'password')) };
  const { error } = await supabase.auth.signUp(credentials);
  if (error) redirect('/signup?error=signup-failed');
  redirect('/login?status=verify-email');
}

export async function forgotPasswordAction(formData: FormData) {
  const supabase = await getServerAuthClient();
  const recoveryEmail = email.parse(formString(formData, 'email'));
  const { error } = await supabase.auth.resetPasswordForEmail(recoveryEmail, { redirectTo: '/reset-password' });
  if (error) redirect('/forgot-password?error=reset-failed');
  redirect('/forgot-password?status=sent');
}

export async function resetPasswordAction(formData: FormData) {
  const supabase = await getServerAuthClient();
  const nextPassword = password.parse(formString(formData, 'password'));
  const confirmPassword = formString(formData, 'confirmPassword');
  if (nextPassword !== confirmPassword) redirect('/reset-password?error=password-mismatch');
  const { error } = await supabase.auth.updateUser({ password: nextPassword });
  if (error) redirect('/reset-password?error=reset-failed');
  redirect('/dashboard');
}

export async function signOutAction() {
  const supabase = await getServerAuthClient();
  await supabase.auth.signOut();
  redirect('/login');
}
