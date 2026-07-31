export function calculateStorageUsage(files: Array<{sizeBytes:number;deletedAt?:Date|null}>){ return files.filter(f=>!f.deletedAt).reduce((sum,f)=>sum+f.sizeBytes,0); }
export function nextVersion(current?:number){ return (current ?? 0) + 1; }
