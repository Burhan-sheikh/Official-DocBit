import { describe, expect, it } from 'vitest';
import { password, workspaceName } from '@/lib/validations/core';
import { canDownloadFile, assertProjectDelete } from '@/lib/services/permissions';
import { assertWithinQuota, GB } from '@/lib/services/subscriptions';
import { assertUsage, limitFor, downgradeAllowed } from '@/lib/services/usage-limits';
import { buildRazorpayOrder, verifyRazorpayPaymentSignature } from '@/lib/services/razorpay';
import { hashShareToken, assertShareAccess } from '@/lib/services/sharing';
import crypto from 'node:crypto';
describe('phase 1 backend foundations',()=>{
 it('validates strong passwords and workspace names',()=>{ expect(password.safeParse('Aa123456789!').success).toBe(true); expect(workspaceName.safeParse('Team').success).toBe(true); });
 it('enforces permissions',()=>{ expect(canDownloadFile('view_download')).toBe(true); expect(()=>assertProjectDelete('editor')).toThrow(/Only owners/); });
 it('enforces quotas',()=>{ expect(()=>assertWithinQuota('free',{storage:2*GB})).toThrow(/Storage/); expect(limitFor('business','collaborators')).toBe(50); expect(()=>assertUsage('free','tool_conversations',10)).toThrow(/tool_conversations/); expect(downgradeAllowed()).toBe(true); });
 it('verifies razorpay signatures and order shape',()=>{ const secret='s'; const orderId='order_1'; const paymentId='pay_1'; const signature=crypto.createHmac('sha256',secret).update(`${orderId}|${paymentId}`).digest('hex'); expect(verifyRazorpayPaymentSignature({orderId,paymentId,signature,secret})).toBe(true); expect(buildRazorpayOrder({amountInr:499,receipt:'r'}).amount).toBe(49900); });
 it('hashes share tokens and enforces share permissions',()=>{ expect(hashShareToken('token')).toHaveLength(64); expect(()=>assertShareAccess({canView:true,canDownload:false},'download')).toThrow(/download/); });
});
