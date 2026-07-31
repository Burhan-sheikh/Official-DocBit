import { fileName, positiveBytes } from '@/lib/validations/core';
import { nextVersion } from './storage';
export function registerFileInput(input:{originalName:string;sizeBytes:number;mimeType?:string}){ return { originalName: fileName.parse(input.originalName), sizeBytes: positiveBytes.parse(input.sizeBytes), mimeType: input.mimeType, version: nextVersion() }; }
export function buildStoragePath(projectId:string, fileId:string, version:number, name:string){ return `projects/${projectId}/files/${fileId}/v${version}/${encodeURIComponent(name)}`; }
