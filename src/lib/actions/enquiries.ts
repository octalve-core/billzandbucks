'use server';
import { db,databaseConfigured } from '@/lib/db';
import { redirect } from 'next/navigation';
import { cookies,headers } from 'next/headers';
import { promotion } from '@/lib/site';
import { collections } from '@/lib/catalogue';
import { catalogueReels } from '@/lib/video-catalogue';
import { createHmac } from 'node:crypto';
import { after } from 'next/server';
import { parseEmail } from '@/lib/email-address';
import { emailReceiptConfigured,sendEnquiryEmail } from '@/lib/enquiry-email';
import { signEnquiryReceipt } from '@/lib/enquiry-receipt';
export async function submitEnquiry(form:FormData){
 if(!databaseConfigured())redirect('/enquire?error=1');
 const name=String(form.get('name')??'').trim().slice(0,100), details=String(form.get('message')??'').trim().slice(0,1200);
 const email=parseEmail(form.get('email'));
 const category=collections.find(c=>c.slug===form.get('category')),reel=catalogueReels.find(r=>r.id===form.get('reel'));
 const context=[category?.name,reel?'Video: '+reel.url:''].filter(Boolean).join(' · ');
 const phone=String(form.get('phone')??'').replace(/[\s()-]/g,'').replace(/^0(?=\d{10}$)/,'+234');
 const clean=(v:FormDataEntryValue|null,max:number)=>typeof v==='string'&&v.length<=max&&/^[a-zA-Z0-9_-]+$/.test(v)?v:'';
 const product=clean(form.get('product'),80),source=clean(form.get('source'),40)||'website',campaign=clean(form.get('campaign'),80)||(promotion.enabled?promotion.id:'');
 const message=[promotion.enabled?`Request for ${promotion.percent}% offer`:'Purchase request',context,details,product?'Product reference: '+product:''].filter(Boolean).join('\n');
 const retry=new URLSearchParams({error:'1',utm_source:source,utm_campaign:campaign});if(product)retry.set('product',product);if(category)retry.set('category',category.slug);if(reel)retry.set('reel',reel.id);
 if(email===null||!name||(!details&&!context&&!product)||!/^\+?\d{7,15}$/.test(phone))redirect('/enquire?'+retry.toString());
 let reference='';try{
 const sql=db();const h=await headers();const ip=h.get('x-vercel-forwarded-for')??h.get('x-forwarded-for')??'unknown';
 const key='enquiry:'+createHmac('sha256',process.env.DATABASE_URL!).update(ip).digest('hex');
 const [limit]=await sql`INSERT INTO rate_limits(key,window_start,count) VALUES(${key},now(),1) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN rate_limits.window_start<now()-interval '15 minutes' THEN 1 ELSE rate_limits.count+1 END,window_start=CASE WHEN rate_limits.window_start<now()-interval '15 minutes' THEN now() ELSE rate_limits.window_start END RETURNING count`;
 if(Number(limit.count)<=10){
 const [selected]=product?await sql`SELECT id FROM products WHERE id=${product} AND published`:[];
 if(!product||selected||details||context){
 const consent=form.get('consent')==='on';
 const [row]=await sql`WITH customer AS (INSERT INTO customers(name,phone) VALUES(${name},${phone}) ON CONFLICT(phone) DO UPDATE SET phone=EXCLUDED.phone RETURNING id) INSERT INTO enquiries(customer_id,product_id,message,source,campaign,marketing_requested,contact_email,receipt_email_status) SELECT id,(SELECT id FROM products WHERE id=${product} AND published),${message},${source},${campaign},${consent},${email??null},${email?'pending':'not_requested'} FROM customer RETURNING id`;
 reference=String(row?.id??'');
 }}
 }catch{ /* Show a retry option if the database is unavailable. */ }
 if(!reference)redirect('/enquire?'+retry.toString());
 if(email&&emailReceiptConfigured())after(async()=>{try{await sendEnquiryEmail(reference)}catch{}});
 const receipt=signEnquiryReceipt(reference);
 if(!receipt)redirect('/enquire?'+retry.toString());
 // Keep the signed receipt out of URLs that advertising tags could observe.
 (await cookies()).set('bb_enq_'+reference,receipt,{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/enquire',maxAge:24*60*60});
 redirect('/enquire?'+new URLSearchParams({sent:'1',ref:reference,utm_source:source,utm_campaign:campaign}).toString());
}
