import { requireUser } from '@/lib/services/auth';
import { getServiceSupabase } from '@/lib/supabase/server';

export async function getCurrentProfileSummary() {
  const user = await requireUser();
  const supabase = getServiceSupabase();
  const [{ data: profile }, { count: workspaceCount }, { count: subscriptionCount }] = await Promise.all([
    supabase.from('profiles').select('id,email,full_name,avatar_url,created_at').eq('id', user.id).maybeSingle(),
    supabase.from('workspaces').select('id', { count: 'exact', head: true }).eq('account_id', user.id).is('deleted_at', null),
    supabase.from('user_subscriptions').select('id', { count: 'exact', head: true }).eq('user_id', user.id),
  ]);
  return { user, profile, workspaceCount: workspaceCount ?? 0, subscriptionCount: subscriptionCount ?? 0 };
}

export async function getWorkspaceSummaries() {
  const user = await requireUser();
  const supabase = getServiceSupabase();
  const { data, error } = await supabase.from('workspaces').select('id,name,slug,created_at,updated_at').eq('account_id', user.id).is('deleted_at', null).order('updated_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getProjectSummaries() {
  const user = await requireUser();
  const supabase = getServiceSupabase();
  const { data, error } = await supabase.from('project_members').select('role,favorite,pinned,projects(id,name,slug,category,tags,is_archived,updated_at,workspaces(name,slug))').eq('user_id', user.id).is('deleted_at', null).order('updated_at', { referencedTable: 'projects', ascending: false });
  if (error) throw error;
  return data ?? [];
}
