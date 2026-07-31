export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
export type LogContext = Record<string, string | number | boolean | null | undefined>;
function redact(value: unknown): unknown { if (typeof value !== 'object' || value === null) return value; return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([k,v]) => [/secret|password|token|signature|key/i.test(k) ? [k,'[REDACTED]'] : [k,v]])); }
export function log(level: LogLevel, message: string, context: LogContext = {}) { const entry = { level, message, context: redact(context), timestamp: new Date().toISOString() }; if (level === 'error') console.error(JSON.stringify(entry)); else console.log(JSON.stringify(entry)); }
