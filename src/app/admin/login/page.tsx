import { authConfigured,isAdmin } from '@/lib/auth';
import { login } from '@/lib/actions/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/lib/site';
export default async function Page({searchParams}:{searchParams:Promise<{error?:string}>}){
 if(await isAdmin())redirect('/admin');const q=await searchParams;
 return <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-12"><Image src="/images/logo-corrected.webp" alt={site.name} width={960} height={226} className="h-auto w-[240px] brightness-0 invert" priority/><h1 className="mt-3 font-display text-4xl">Staff sign in</h1>{authConfigured()?<form action={login} className="mt-8 grid gap-4 rounded-lg border border-white/10 bg-[#25221e] p-6">{q.error&&<p role="alert" className="text-sm text-red-300">Unable to sign in. Check credentials or try again later.</p>}<label className="text-sm">Password<input type="password" autoComplete="current-password" name="password" required maxLength={256} className="mt-2 block w-full rounded border border-white/15 bg-[#191815] p-3"/></label><button className="rounded-full bg-gold p-3 font-semibold text-ink">Sign in</button></form>:<p className="mt-6 text-sm">Management access is not configured. Contact your website administrator.</p>}<Link href="/" className="mt-6 text-sm underline">Return to website</Link></main>
}
