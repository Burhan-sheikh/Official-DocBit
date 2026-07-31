import { type PlanCode } from './subscriptions';
export type SubscriptionStatus = 'created'|'active'|'past_due'|'cancelled'|'expired'|'grace';
export function nextBillingPeriod(from: Date, interval: 'monthly'|'yearly'){ const next = new Date(from); if(interval === 'monthly') next.setMonth(next.getMonth()+1); else next.setFullYear(next.getFullYear()+1); return next; }
export function canAccess(status: SubscriptionStatus, graceUntil?: Date | null){ return status === 'active' || (status === 'grace' && !!graceUntil && graceUntil.getTime() > Date.now()); }
export function subscriptionChange(from: PlanCode, to: PlanCode){ return { from, to, deletesData: false, requiresQuotaEnforcement: true }; }
