import { workspaceName, slug } from '@/lib/validations/core';
export const workspaceInput = { parseCreate(input:{name:string;slug:string}){ return { name: workspaceName.parse(input.name), slug: slug.parse(input.slug) }; } };
