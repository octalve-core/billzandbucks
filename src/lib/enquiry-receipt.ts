import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';

const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const ttl=24*60*60;
const signingKey=()=>process.env.ENQUIRY_RECEIPT_SECRET||process.env.DATABASE_URL||'';
const mac=(key:string,reference:string,expires:number)=>
 createHmac('sha256',key).update('bb/enquiry-receipt/v1\0'+reference+'\0'+expires).digest('hex');

// A receipt is issued only after a successful database insert.
// It carries the random request ID and expiry, never the customer's PII.
export function signEnquiryReceipt(reference:string,now=Math.floor(Date.now()/1000)){
 const key=signingKey();
 if(!key||!uuid.test(reference))return '';
 const expires=now+ttl;
 return expires+'.'+mac(key,reference,expires);
}
export function verifyEnquiryReceipt(reference:string,receipt:string,now=Math.floor(Date.now()/1000)){
 const key=signingKey();
 if(!key||!uuid.test(reference)||!/^\d{1,12}\.[0-9a-f]{64}$/.test(receipt))return false;
 const [raw,signature]=receipt.split('.');
 const expires=Number(raw);
 if(!Number.isSafeInteger(expires)||expires<=now||expires>now+ttl+60)return false;
 return timingSafeEqual(Buffer.from(signature,'hex'),Buffer.from(mac(key,reference,expires),'hex'));
}
