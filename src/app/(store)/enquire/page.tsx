import Link from 'next/link';
import { cookies } from 'next/headers';
import { getProducts } from '@/lib/products';
import { emailReceiptConfigured } from '@/lib/enquiry-email';
import { db,databaseConfigured } from '@/lib/db';
import { verifyEnquiryReceipt } from '@/lib/enquiry-receipt';
import { collections } from '@/lib/catalogue';
import { catalogueReels } from '@/lib/video-catalogue';
import { campaignValue } from '@/lib/campaign';
import { promotion,site } from '@/lib/site';
import { money } from '@/lib/money';
import { purchaseWhatsApp,purchaseButton,secondaryButton } from '@/lib/purchase';
import PurchaseForm from '@/features/products/component/purchase-form';
export const metadata={title:'Request your offer',robots:{index:false,follow:true}};
export const dynamic='force-dynamic';
type Query=Record<string,string|string[]|undefined>;
const one=(v:string|string[]|undefined)=>typeof v==='string'?v:'';
export default async function Page({searchParams}:{searchParams:Promise<Query>}){
 const q=await searchParams;
 let enabled=databaseConfigured();
 let items:Awaited<ReturnType<typeof getProducts>>=[];
 try{items=await getProducts()}catch{enabled=false;}
 const selected=items.find(p=>p.id===one(q.product)),category=collections.find(c=>c.slug===one(q.category)),reel=catalogueReels.find(r=>r.id===one(q.reel));
 const context=[category?.name,reel?'Video: '+reel.url:''].filter(Boolean).join(' · ');
 const ref=one(q.ref);
 const cookieReceipt=/^[a-f0-9-]{36}$/i.test(ref)?(await cookies()).get('bb_enq_'+ref)?.value||'':'';
 const legacyReceipt=one(q.receipt);
 const confirmed=one(q.sent)==='1'&&verifyEnquiryReceipt(ref,cookieReceipt||legacyReceipt);
 let emailStatus='';
 if(confirmed&&enabled)try{const [row]=await db()`SELECT receipt_email_status FROM enquiries WHERE id=${ref}::uuid`;emailStatus=String(row?.receipt_email_status??'')}catch{}
 const measurementRef=confirmed&&!legacyReceipt&&cookieReceipt?ref:undefined;
 const source=campaignValue(one(q.utm_source),40)||'website',campaign=campaignValue(one(q.utm_campaign));
 return <section className="mx-auto grid max-w-[1120px] gap-8 px-5 py-12 sm:px-10 lg:grid-cols-[.8fr_1.2fr] lg:py-20">
 <div><Link href="/offers" className="text-sm text-gold hover:underline">← Back to offers</Link><p className="mt-6 text-xs tracking-widest text-gold">{site.name}</p><h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{promotion.enabled?`Claim your ${promotion.percent}% discount`:'Request to buy'}</h1><p className="mt-4 max-w-md text-sm leading-7 text-muted">Choose your products. Our team will confirm your final price, availability and delivery before you pay.</p>{selected&&<p className="mt-5 border border-gold/40 p-4 text-sm text-gold">{selected.name}{selected.priceKobo!=null?' · '+money(selected.priceKobo):''}</p>}<p className="mt-6 text-sm text-muted">{site.address}</p></div>
 <div>{confirmed?<div role="status" data-bb-verified-enquiry={measurementRef} className="rounded-sm border border-gold/40 bg-panel p-6"><h2 className="font-display text-2xl">Request received</h2><p className="mt-3 text-sm leading-6 text-muted">Our showroom team can now confirm your quotation. This is not a paid order.</p>{emailStatus==='accepted'&&<p className="mt-2 text-sm text-muted">Your email acknowledgement has been submitted to our email service.</p>}{emailReceiptConfigured()&&['pending','sending'].includes(emailStatus)&&<p className="mt-2 text-sm text-muted">Your email acknowledgement is being processed.</p>}{emailStatus==='failed'&&<p className="mt-2 text-sm text-muted">Your request is saved. If you do not receive an email, keep the reference below.</p>}<p className="mt-3 break-all text-xs text-gold">Request reference: {ref}</p><div className="mt-5 grid gap-3"><a href={purchaseWhatsApp('my submitted request '+ref)} className={purchaseButton}>Continue on WhatsApp</a><Link href="/offers" className={secondaryButton}>Continue shopping</Link></div></div>:<PurchaseForm key={selected?.id||context||'general'} items={items.map(p=>({id:p.id,name:p.name,priceLabel:p.priceKobo!=null?money(p.priceKobo)+' · confirm final offer price':''}))} selected={selected?.id||''} context={context} category={category?.slug||''} reel={reel?.id||''} source={source} campaign={campaign} enabled={enabled} receiptEnabled={emailReceiptConfigured()} error={one(q.error)==='1'||(one(q.sent)==='1'&&!confirmed)}/>}</div>
 </section>
}
