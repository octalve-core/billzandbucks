'use server';
import { authConfigured,passwordMatches,permit,createSession,endSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { createHash } from 'node:crypto';
export async function login(form:FormData){
 if(!authConfigured())redirect('/admin/login?error=1');const h=await headers();const ip=h.get('x-vercel-forwarded-for')??h.get('x-forwarded-for')??'unknown';
 if(!(await permit('admin:'+createHash('sha256').update(ip).digest('hex'),8))||!(await permit('admin:global',40))||!passwordMatches(String(form.get('password')??'')))redirect('/admin/login?error=1');
 await createSession();redirect('/admin');
}
export async function logout(){await endSession();redirect('/admin/login');}
