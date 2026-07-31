export function activityEvent(action:string, metadata:Record<string,unknown>={}){ return { action, metadata, createdAt: new Date().toISOString() }; }
