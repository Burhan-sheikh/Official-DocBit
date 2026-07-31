import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createServerClient } from '@supabase/ssr';
import { env } from '@/lib/env';
export async function getServerAuthClient(){ if(!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_ANON_KEY) throw new Error('Supabase auth environment is not configured'); const store = await cookies(); return createServerClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, { cookies: { getAll: () => store.getAll(), setAll: (items) => items.forEach(({name,value,options}) => store.set(name,value,options)) } }); }
export async function requireUser(){ const supabase = await getServerAuthClient(); const { data, error } = await supabase.auth.getUser(); if(error || !data.user) redirect('/login'); return data.user; }
