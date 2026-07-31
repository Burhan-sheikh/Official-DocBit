import { forbidden } from './errors';
export type Role = 'owner'|'editor';
export type FilePermission = 'private'|'view_only'|'view_download'|'download_only'|'owner_only';
export function assertProjectDelete(role: Role){ if(role !== 'owner') throw forbidden('Only owners can delete projects'); }
export function canEditContent(role: Role){ return role === 'owner' || role === 'editor'; }
export function canViewFile(p: FilePermission, isOwner=false){ return isOwner || ['view_only','view_download'].includes(p); }
export function canDownloadFile(p: FilePermission, isOwner=false){ return isOwner || ['view_download','download_only'].includes(p); }
