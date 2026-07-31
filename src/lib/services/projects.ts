import { projectName, slug } from '@/lib/validations/core';
export type ProjectSort = 'created_at'|'updated_at'|'name';
export function parseProjectCreate(input:{name:string;slug:string;tags?:string[];category?:string;metadata?:Record<string,unknown>}){ return { name: projectName.parse(input.name), slug: slug.parse(input.slug), tags: input.tags ?? [], category: input.category, metadata: input.metadata ?? {} }; }
export function duplicateProjectName(name:string){ return `${name} Copy`; }
