import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { money } from '@/lib/money';
import PrintButton from '@/features/admin/print-button';
import Link from 'next/link';
import Image from 'next/image';
export default async function Page({params}:{params:Promise<{id:string}>}){
 await requireAdmin();const {id}=await params;if(!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id))notFound();
 const [r]=await db()`SELECT q.*,c.name,c.phone,o.id AS order_id,o.status,o.payment_reference,o.paid_at FROM quotations q JOIN enquiries e ON e.id=q.enquiry_id JOIN customers c ON c.id=e.customer_id LEFT JOIN orders o ON o.quotation_id=q.id WHERE q.id=${id}::uuid`;if(!r)notFound();
 return <main className="mx-auto max-w-3xl bg-white p-6 text-[#211e1a] [color-scheme:light] sm:p-10"><div className="mb-8 flex justify-between print:hidden"><Link href="/admin?section=quotes" className="underline">Back</Link><PrintButton/></div><Image src="/images/logo-corrected.webp" alt={site.name} width={960} height={226} className="h-auto w-[240px]"/><p className="mt-3 text-sm font-semibold">{site.name}</p><p className="mt-2 text-sm">{site.address}<br/>{site.phone} · {site.alternatePhone}</p><h1 className="mt-8 text-2xl font-semibold">{r.order_id?'Invoice':'Quotation'}</h1><p className="text-sm">Reference: {r.order_id??r.id}</p><p className="text-sm">Issued: {new Date(r.created_at).toLocaleDateString('en-NG')}</p><div className="mt-8 border-y border-black/15 py-5"><p className="text-xs uppercase">Customer</p><p>{r.name}</p><p>{r.phone}</p></div><p className="mt-6 whitespace-pre-wrap">{r.description}</p><p className="mt-8 text-right text-2xl font-semibold">Total: {money(Number(r.amount_kobo))}</p>{r.order_id&&<p className="mt-3 text-right text-sm">Status: {r.status}{r.payment_reference?' · '+r.payment_reference:''}</p>}<p className="mt-10 text-xs text-neutral-600">Confirm delivery, taxes and other applicable commercial terms with the showroom. A payment status is recorded by authorized staff.</p></main>;
}
