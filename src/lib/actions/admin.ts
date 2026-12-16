'use server';
import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
import { categorySlugs } from '@/lib/catalogue';
const val=(f:FormData,k:string,max=200)=>String(f.get(k)??'').trim().slice(0,max);
const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const cats: readonly string[]=categorySlugs;
const price=(v:string)=>{if(!/^\d{1,9}(?:\.\d{1,2})?$/.test(v))throw new Error('Invalid price');return Math.round(Number(v)*100)};
const imageAllowed=(v:string)=> /^\/images\/[a-zA-Z0-9/_-]+\.(webp|png|jpg|jpeg)$/.test(v)||/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/[a-zA-Z0-9/_-]+\.(webp|png|jpg|jpeg)$/.test(v);
function fail(section:string):never{redirect('/admin?section='+section+'&error=1')}
async function upload(file:File){
 if(!process.env.BLOB_READ_WRITE_TOKEN||file.size>700000)throw new Error('Storage unavailable or file too large');
 const bytes=new Uint8Array(await file.arrayBuffer());
 const jpeg=bytes[0]===255&&bytes[1]===216&&bytes[2]===255,png=bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71,webp=String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP';
 const ext=jpeg?'jpg':png?'png':webp?'webp':null;if(!ext)throw new Error('Invalid image');
 return (await put('products/'+randomUUID()+'.'+ext,Buffer.from(bytes),{access:'public',contentType:jpeg?'image/jpeg':png?'image/png':'image/webp',addRandomSuffix:true})).url;
}
function refresh(id:string){revalidatePath('/');revalidatePath('/shop');revalidatePath('/collections/[slug]','page');revalidatePath('/products/'+id);revalidatePath('/sitemap.xml');revalidatePath('/admin');}
export async function saveProduct(f:FormData){
 await requireAdmin();const id=val(f,'id',80),category=val(f,'category'),name=val(f,'name'),description=val(f,'description',2000),alt=val(f,'alt',200);
 let image=val(f,'image',500);const gallery=val(f,'gallery',5000).split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 try{const raw=val(f,'price',30),amount=raw?price(raw):null;const file=f.get('photo');
 if(!slug.test(id)||!cats.includes(category)||!name||!description||!alt||gallery.length>8||gallery.some(x=>!imageAllowed(x)))throw new Error('Invalid product');
 const specs=Object.fromEntries(val(f,'specifications',3000).split(/\r?\n/).filter(Boolean).map(line=>{const i=line.indexOf(':');if(i<1)throw new Error('Invalid specification');return [line.slice(0,i).trim(),line.slice(i+1).trim()]}));
 if(file instanceof File&&file.size>0)image=await upload(file);if(!imageAllowed(image))throw new Error('Invalid image');
 const sql=db();await sql.transaction([sql`INSERT INTO products(id,category,name,description,image,alt,gallery,specifications,price_kobo,published,featured) VALUES(${id},${category},${name},${description},${image},${alt},${JSON.stringify(gallery)}::jsonb,${JSON.stringify(specs)}::jsonb,${amount},${f.get('published')==='on'},${f.get('featured')==='on'}) ON CONFLICT(id) DO UPDATE SET category=EXCLUDED.category,name=EXCLUDED.name,description=EXCLUDED.description,image=EXCLUDED.image,alt=EXCLUDED.alt,gallery=EXCLUDED.gallery,specifications=EXCLUDED.specifications,price_kobo=EXCLUDED.price_kobo,published=EXCLUDED.published,featured=EXCLUDED.featured,updated_at=now()`,sql`INSERT INTO audit_log(action,subject) VALUES('product_saved',${id})`]);
 }catch{fail('products')}refresh(id);redirect('/admin?section=products&ok=1');
}
export async function archiveProduct(f:FormData){await requireAdmin();const id=val(f,'id',80);if(!slug.test(id))fail('products');const sql=db();await sql.transaction([sql`UPDATE products SET published=false,featured=false,updated_at=now() WHERE id=${id}`,sql`INSERT INTO audit_log(action,subject) VALUES('product_archived',${id})`]);refresh(id);redirect('/admin?section=products&ok=1');}
export async function recordEnquiry(f:FormData){
 await requireAdmin();const name=val(f,'name',100),phone=val(f,'phone',30).replace(/[\s()-]/g,'').replace(/^0(?=\d{10}$)/,'+234'),message=val(f,'message',1500),source=val(f,'source',60),campaign=val(f,'campaign',100);
 if(!name||!message||!/^\+?\d{7,15}$/.test(phone))fail('enquiries');
 await db()`WITH c AS(INSERT INTO customers(name,phone) VALUES(${name},${phone}) ON CONFLICT(phone) DO UPDATE SET name=EXCLUDED.name RETURNING id) INSERT INTO enquiries(customer_id,message,source,campaign) SELECT id,${message},${source||'manual'},${campaign} FROM c`;redirect('/admin?section=enquiries&ok=1');
}
export async function updateEnquiry(f:FormData){
 await requireAdmin();const id=val(f,'id'),status=val(f,'status'),date=val(f,'followup');if(!uuid.test(id)||!['new','qualified','quoted','won','lost'].includes(status)||date&&!/^\d{4}-\d{2}-\d{2}$/.test(date))fail('enquiries');
 try{const sql=db();await sql.transaction([sql`UPDATE enquiries SET status=${status},next_followup=${date||null}::date,updated_at=now() WHERE id=${id}::uuid`,sql`INSERT INTO audit_log(action,subject) VALUES('enquiry_updated',${id})`]);}catch{fail('enquiries')}redirect('/admin?section=enquiries&ok=1');
}
export async function createQuotation(f:FormData){
 await requireAdmin();const id=val(f,'id'),description=val(f,'description',2000);
 try{const amount=price(val(f,'amount'));if(!uuid.test(id)||!description||amount<=0)throw new Error('Invalid quote');const sql=db();await sql.transaction([sql`INSERT INTO quotations(enquiry_id,description,amount_kobo) VALUES(${id}::uuid,${description},${amount})`,sql`UPDATE enquiries SET status='quoted',updated_at=now() WHERE id=${id}::uuid AND status IN ('new','qualified','quoted')`,sql`INSERT INTO audit_log(action,subject) VALUES('quotation_created',${id})`]);}catch{fail('enquiries')}redirect('/admin?section=quotes&ok=1');
}
export async function createOrder(f:FormData){await requireAdmin();const id=val(f,'id');if(!uuid.test(id))fail('quotes');await db()`INSERT INTO orders(quotation_id) VALUES(${id}::uuid) ON CONFLICT(quotation_id) DO NOTHING`;redirect('/admin?section=orders&ok=1');}
export async function updateOrder(f:FormData){
 await requireAdmin();const id=val(f,'id'),status=val(f,'status'),reference=val(f,'reference',150);if(!uuid.test(id)||!['paid','fulfilled','cancelled'].includes(status)||status==='paid'&&!reference)fail('orders');
 const rows=await db()`WITH changed AS (UPDATE orders SET status=${status},payment_reference=CASE WHEN ${status}='paid' THEN ${reference} ELSE payment_reference END,paid_at=CASE WHEN ${status}='paid' THEN now() ELSE paid_at END,fulfilled_at=CASE WHEN ${status}='fulfilled' THEN now() ELSE fulfilled_at END WHERE id=${id}::uuid AND ((status='pending' AND ${status} IN ('paid','cancelled')) OR (status='paid' AND ${status}='fulfilled')) RETURNING quotation_id), lead_update AS(UPDATE enquiries SET status='won',updated_at=now() WHERE ${status}='paid' AND id IN (SELECT enquiry_id FROM quotations WHERE id IN (SELECT quotation_id FROM changed))), audit AS (INSERT INTO audit_log(action,subject) SELECT ${'order_'+status},${id} FROM changed) SELECT * FROM changed`;
 if(!rows.length)fail('orders');redirect('/admin?section=orders&ok=1');
}
export async function updateCustomer(f:FormData){await requireAdmin();const id=val(f,'id'),note=val(f,'note',1000),revoke=f.get('revoke')==='on',confirm=f.get('confirm')==='on';if(!uuid.test(id))fail('customers');await db()`UPDATE customers SET loyalty_note=${note},marketing_consent=CASE WHEN ${revoke} THEN false WHEN ${confirm} AND EXISTS(SELECT 1 FROM enquiries WHERE customer_id=${id}::uuid AND marketing_requested) THEN true ELSE marketing_consent END,consent_updated_at=CASE WHEN ${revoke} OR (${confirm} AND EXISTS(SELECT 1 FROM enquiries WHERE customer_id=${id}::uuid AND marketing_requested)) THEN now() ELSE consent_updated_at END WHERE id=${id}::uuid`;redirect('/admin?section=customers&ok=1');}
