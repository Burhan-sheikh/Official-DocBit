-- Phase 1 hardening: backend enforcement helpers, uniqueness, quotas, auditability.
create table if not exists share_access_attempts (
  id uuid primary key default gen_random_uuid(),
  project_share_id uuid not null references project_shares(id) on delete cascade,
  ip_hash text not null,
  success boolean not null default false,
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
create unique index if not exists one_active_subscription_per_user on user_subscriptions(user_id) where status in ('created','active','past_due','grace');
create unique index if not exists one_default_file_permission on file_permissions(file_id) where principal_user_id is null and deleted_at is null;
create index if not exists idx_user_subscriptions_user_status on user_subscriptions(user_id,status);
create index if not exists idx_usage_limits_user_metric on usage_limits(user_id,metric,resets_at);
create index if not exists idx_webhook_events_provider_type on webhook_events(provider,event_type,created_at desc);
create index if not exists idx_share_access_attempts_rate on share_access_attempts(project_share_id,ip_hash,created_at desc);
alter table share_access_attempts enable row level security;
create trigger share_access_attempts_updated_at before update on share_access_attempts for each row execute function set_updated_at();
create or replace function is_project_owner(p_project uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from project_members where project_id=p_project and user_id=auth.uid() and role='owner' and deleted_at is null)
$$;
create or replace function is_project_editor_or_owner(p_project uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from project_members where project_id=p_project and user_id=auth.uid() and role in ('owner','editor') and deleted_at is null)
$$;
create or replace function project_storage_bytes(p_project uuid) returns bigint language sql stable security definer set search_path = public as $$
  select coalesce(sum(size_bytes),0)::bigint from files where project_id=p_project and deleted_at is null and permanently_deleted_at is null
$$;
create or replace function workspace_storage_bytes(p_workspace uuid) returns bigint language sql stable security definer set search_path = public as $$
  select coalesce(sum(f.size_bytes),0)::bigint from files f join projects p on p.id=f.project_id where p.workspace_id=p_workspace and f.deleted_at is null and f.permanently_deleted_at is null and p.deleted_at is null
$$;
create or replace function active_share_attempts(p_share uuid, p_ip_hash text, p_since interval default interval '1 hour') returns integer language sql stable security definer set search_path = public as $$
  select count(*)::integer from share_access_attempts where project_share_id=p_share and ip_hash=p_ip_hash and created_at > now() - p_since
$$;
create policy share_attempt_insert_service on share_access_attempts for insert with check (true);
drop policy if exists project_owner_write on projects;
create policy project_owner_write on projects for update using (is_project_owner(id)) with check (is_project_owner(id));
create policy project_insert_workspace_owner on projects for insert with check (exists(select 1 from workspaces w where w.id=workspace_id and w.account_id=auth.uid() and w.deleted_at is null));
create policy project_member_owner_manage on project_members for all using (is_project_owner(project_id)) with check (is_project_owner(project_id));
create policy files_project_owner_insert on files for insert with check (is_project_editor_or_owner(project_id));
create policy files_project_owner_update on files for update using (is_project_editor_or_owner(project_id)) with check (is_project_editor_or_owner(project_id));
create policy file_permissions_owner_manage on file_permissions for all using (exists(select 1 from files f where f.id=file_id and is_project_owner(f.project_id))) with check (exists(select 1 from files f where f.id=file_id and is_project_owner(f.project_id)));
create policy project_shares_owner_manage on project_shares for all using (is_project_owner(project_id)) with check (is_project_owner(project_id));
