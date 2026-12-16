import { databaseConfigured,db } from '@/lib/db';
import { permit } from '@/lib/auth';
import { createHmac } from 'node:crypto';
const events=['page_view','product_view','enquiry_click','call_click'];
const clean=(v:unknown,max:number)=>typeof v==='string'&&/^[a-zA-Z0-9_-]+$/.test(v)&&v.length<=max?v:'';
export async function POST(request:Request){
 if(!databaseConfigured()||process.env.ENABLE_FIRST_PARTY_ANALYTICS!=='true'||!process.env.ADMIN_PASSWORD_HASH)return new Response(null,{status:204});
 if(request.headers.get('origin')!==new URL(request.url).origin)return new Response(null,{status:403});
 if(Number(request.headers.get('content-length')??0)>2048)return new Response(null,{status:413});
 try{const body=await request.text();if(body.length>2048)return new Response(null,{status:413});const data=JSON.parse(body);
 if(!events.includes(data.event)||typeof data.path!=='string'||!/^\/(?:[a-z0-9-]+\/?)*$/.test(data.path)||data.path.length>150||data.path.startsWith('/admin'))return new Response(null,{status:400});
 const ip=request.headers.get('x-vercel-forwarded-for')??request.headers.get('x-forwarded-for')??'unknown';
 if(!(await permit('event:'+createHmac('sha256',process.env.ADMIN_PASSWORD_HASH).update(ip).digest('hex'),120)))return new Response(null,{status:429});
 await db()`INSERT INTO marketing_events(event,path,source,campaign) VALUES(${data.event},${data.path},${clean(data.source,40)||'direct'},${clean(data.campaign,80)})`;
 return new Response(null,{status:204});}catch{return new Response(null,{status:400});}
}
