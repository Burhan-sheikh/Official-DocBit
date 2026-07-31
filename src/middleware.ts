import { NextResponse, type NextRequest } from 'next/server';
const protectedPaths = ['/auth-test','/database-health','/workspace-crud','/project-crud','/file-upload-test','/subscription-test','/razorpay-test','/runtime-diagnostics'];
export function middleware(req: NextRequest){ const isProtected = protectedPaths.some((p)=>req.nextUrl.pathname.startsWith(p)); if(!isProtected) return NextResponse.next(); return NextResponse.next({ request: req }); }
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
