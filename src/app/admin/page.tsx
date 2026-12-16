import { requireAdmin } from '@/lib/auth';
import { logout } from '@/lib/actions/auth';
import Products from '@/features/admin/products';
import Reports from '@/features/admin/reports';
import { Enquiries,Quotes,Orders,Customers } from '@/features/admin/sales';
import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/lib/site';
const sections=[['overview','Overview'],['products','Products'],['enquiries','Enquiries'],['quotes','Quotations'],['orders','Orders & invoices'],['customers','Customers']] as const;
export default async function Page({searchParams}:{searchParams:Promise<{section?:string;edit?:string;ok?:string;error?:string}>}){
 await requireAdmin();const q=await searchParams;const section=sections.some(x=>x[0]===q.section)?q.section:'overview';
 return <div className="min-h-screen"><header className="border-b border-black/10 bg-white"><div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-5 py-4"><div><Image src="/images/logo-corrected.webp" alt={site.name} width={960} height={226} className="h-auto w-[160px]"/><h1 className="text-xl font-semibold">Management</h1></div><div className="flex items-center gap-4"><Link href="/" className="text-sm underline">View website</Link><form action={logout}><button className="text-sm">Sign out</button></form></div></div></header><div className="mx-auto grid max-w-[1500px] gap-5 px-5 py-6 lg:grid-cols-[190px_minmax(0,1fr)]"><nav aria-label="Management sections" className="flex gap-2 overflow-x-auto lg:flex-col">{sections.map(([id,label])=><Link key={id} href={'/admin?section='+id} aria-current={section===id?'page':undefined} className={`shrink-0 rounded-md px-3 py-3 text-sm ${section===id?'bg-[#211e1a] text-white':'hover:bg-black/5'}`}>{label}</Link>)}</nav><main className="min-w-0"><h2 className="mb-5 text-2xl font-semibold">{sections.find(x=>x[0]===section)?.[1]}</h2>{q.ok&&<p role="status" className="mb-4 rounded bg-green-50 p-3 text-sm text-green-800">Saved successfully.</p>}{q.error&&<p role="alert" className="mb-4 rounded bg-red-50 p-3 text-sm text-red-800">Unable to save. Check the inputs or configuration.</p>}{section==='products'?<Products edit={q.edit}/>:section==='enquiries'?<Enquiries/>:section==='quotes'?<Quotes/>:section==='orders'?<Orders/>:section==='customers'?<Customers/>:<Reports/>}</main></div></div>;
}
