import 'server-only';
import { db } from '@/lib/db';
import { createHmac } from 'node:crypto';
import { site } from '@/lib/site';
import { parseEmail } from '@/lib/email-address';

export function emailReceiptConfigured(){return Boolean(process.env.RESEND_API_KEY?.trim()&&process.env.ENQUIRY_EMAIL_FROM?.trim())}

// The enquiry row is a durable single-message outbox. A receipt is not a purchase.
// No recipient address, customer name or free-text requirements go to analytics or logs.
export async function sendEnquiryEmail(id:string,manual=false):Promise<boolean>{
 if(!emailReceiptConfigured()||!process.env.DATABASE_URL||!/^([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/i.test(id))return false;
 const sql=db();
 let attempt=0;
 try{
  const [row]=await sql`UPDATE enquiries SET receipt_email_status='sending',receipt_email_attempts=receipt_email_attempts+1,
   receipt_email_first_attempt_at=COALESCE(receipt_email_first_attempt_at,now()),receipt_email_attempted_at=now()
   WHERE id=${id}::uuid AND contact_email IS NOT NULL AND receipt_email_attempts<3
   AND (receipt_email_first_attempt_at IS NULL OR receipt_email_first_attempt_at>now()-interval '23 hours')
   AND (receipt_email_status='pending' OR (${manual} AND (receipt_email_status='failed' OR (receipt_email_status='sending' AND receipt_email_attempted_at<now()-interval '2 minutes'))))
   RETURNING contact_email,receipt_email_attempts`;
  if(!row)return false;
  attempt=Number(row.receipt_email_attempts);
  const to=parseEmail(row.contact_email);
  if(!to)throw new Error('Invalid receipt address');
  // Protect the free quota from automated abuse; separate from the enquiry rate limit.
  const recipientKey='receipt-recipient:'+createHmac('sha256',process.env.DATABASE_URL).update(to.toLowerCase()).digest('hex');
  if(!manual){
   const [recipient]=await sql`INSERT INTO rate_limits(key,window_start,count) VALUES(${recipientKey},now(),1)
    ON CONFLICT(key) DO UPDATE SET count=CASE WHEN rate_limits.window_start<now()-interval '15 minutes' THEN 1 ELSE rate_limits.count+1 END,
    window_start=CASE WHEN rate_limits.window_start<now()-interval '15 minutes' THEN now() ELSE rate_limits.window_start END RETURNING count`;
   if(Number(recipient.count)>1)throw new Error('Recipient receipt rate limit');
  }
  const [daily]=await sql`INSERT INTO rate_limits(key,window_start,count) VALUES('receipt-daily',now(),1)
   ON CONFLICT(key) DO UPDATE SET count=CASE WHEN rate_limits.window_start<now()-interval '24 hours' THEN 1 ELSE rate_limits.count+1 END,
   window_start=CASE WHEN rate_limits.window_start<now()-interval '24 hours' THEN now() ELSE rate_limits.window_start END RETURNING count`;
  if(Number(daily.count)>90)throw new Error('Daily receipt limit');
  const subject='Your enquiry has been received | Billz & Bucks Interiors';
  const message='Thank you for your interest in Billz & Bucks Interiors. Our showroom team will review your request and contact you to confirm availability, final pricing and delivery options. This acknowledgement is not an order or a payment confirmation.';
  const chat='https://wa.me/'+site.whatsapp+'?text='+encodeURIComponent('Hello, I am following up on enquiry '+id);
  const plain=message+'\n\nRequest reference: '+id+'\n\nShowroom: '+site.address+'\nTelephone: '+site.phone+'\nWhatsApp: '+chat+'\nWebsite: '+site.url;
  const html=`<!doctype html><html lang="en"><body style="margin:0;background:#f6f3ee;font-family:Arial,sans-serif;color:#1d1b18"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px"><table role="presentation" width="100%" style="max-width:560px;background:#fff;border:1px solid #e5dfd4" cellpadding="0" cellspacing="0"><tr><td style="background:#171511;padding:24px;color:#c5a778;font-size:15px;letter-spacing:2px">BILLZ &amp; BUCKS INTERIORS</td></tr><tr><td style="padding:28px 24px"><h1 style="font:28px Georgia,serif;margin:0 0 16px">Your request is received.</h1><p style="font-size:15px;line-height:1.65">${message}</p><p style="font-size:13px;line-height:1.6;overflow-wrap:anywhere"><strong>Request reference</strong><br>${id}</p><p style="margin:24px 0"><a href="${chat}" style="display:inline-block;background:#b79a6c;color:#171511;text-decoration:none;font-weight:bold;padding:14px 20px;border-radius:3px">Chat with our showroom</a></p><p style="font-size:13px;line-height:1.6;color:#504b43">${site.address}<br>${site.phone}<br><a href="${site.url}" style="color:#65502f">Visit our website</a></p><p style="font-size:12px;color:#68625b">If you did not make this request, you may ignore this email.</p></td></tr></table></td></tr></table></body></html>`;
  const replyTo=parseEmail(process.env.ENQUIRY_EMAIL_REPLY_TO);
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY!.trim(),'Content-Type':'application/json','Idempotency-Key':'enquiry-receipt/'+id},body:JSON.stringify({from:process.env.ENQUIRY_EMAIL_FROM!.trim(),to:[to],subject,html,text:plain,...(replyTo?{reply_to:replyTo}:{})}),signal:AbortSignal.timeout(6000),cache:'no-store'});
  if(!response.ok)throw new Error('Receipt provider declined');
  const result=await response.json() as {id?:unknown};
  if(typeof result.id!=='string'||!result.id)throw new Error('Missing receipt provider ID');
  await sql`UPDATE enquiries SET receipt_email_status='accepted',receipt_email_id=${result.id} WHERE id=${id}::uuid AND receipt_email_attempts=${attempt} AND receipt_email_status='sending'`;
  return true;
 }catch{
  // Never undo or invalidate an enquiry because its acknowledgement fails.
  if(attempt)try{await sql`UPDATE enquiries SET receipt_email_status='failed' WHERE id=${id}::uuid AND receipt_email_attempts=${attempt} AND receipt_email_status='sending'`;}catch{}
  return false;
 }
}
