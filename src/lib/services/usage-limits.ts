import { plans, type PlanCode } from './subscriptions';
export type UsageMetric = 'workspaces' | 'projects' | 'storage_bytes' | 'project_storage_bytes' | 'collaborators' | 'tool_conversations';
export function limitFor(plan: PlanCode, metric: UsageMetric){ const p = plans[plan]; return ({ workspaces:p.workspaces, projects:p.projects, storage_bytes:p.totalStorage, project_storage_bytes:p.projectStorage, collaborators:p.collaborators, tool_conversations:p.conversations })[metric]; }
export function assertUsage(plan: PlanCode, metric: UsageMetric, used: number, increment = 1){ const next = used + increment; const limit = limitFor(plan, metric); if (next > limit) throw new Error(`${metric} limit exceeded`); return { used: next, limit }; }
export function downgradeAllowed(){ return true; }
