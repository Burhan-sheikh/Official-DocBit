import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
export function createShareToken(){ return crypto.randomBytes(32).toString('base64url'); }
export function hashShareToken(token:string){ return crypto.createHash('sha256').update(token).digest('hex'); }
export async function hashSharePassword(password:string){ return bcrypt.hash(password, 12); }
export async function verifySharePassword(password:string, hash:string){ return bcrypt.compare(password, hash); }
export function isShareActive(share:{revokedAt?:Date|null;expiresAt?:Date|null}){ return !share.revokedAt && (!share.expiresAt || share.expiresAt.getTime() > Date.now()); }
export function assertShareAccess(share:{canView:boolean;canDownload:boolean}, action:'view'|'download'){ if(action === 'view' && !share.canView) throw new Error('Share view not allowed'); if(action === 'download' && !share.canDownload) throw new Error('Share download not allowed'); return true; }
