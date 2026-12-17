"use client";
import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import CampaignFields from './campaign-fields';
import { submitEnquiry } from '@/lib/actions/enquiries';
import { promotion,whatsappLink } from '@/lib/site';
import { purchaseButton,secondaryButton,purchaseMessage } from '@/lib/purchase';
import { campaignReference } from '@/lib/campaign';
import { trackGoogleContact } from '@/lib/google-ads';

type Option={id:string;name:string;priceLabel:string};
type Props={items:Option[];selected:string;context:string;category:string;reel:string;source:string;campaign:string;enabled:boolean;receiptEnabled:boolean;error:boolean};
const field='mt-2 block min-h-12 w-full rounded-sm border border-white/20 bg-panel px-4 py-3 text-sm text-ivory focus-visible:outline-2 focus-visible:outline-gold';
function Submit(){const {pending}=useFormStatus();return <button type="submit" disabled={pending} className={purchaseButton+' w-full disabled:opacity-60'}>{pending?'Submitting request…':promotion.enabled?`Request my ${promotion.percent}% offer`:'Send purchase request'}</button>}
export default function PurchaseForm({items,selected,context,category,reel,source,campaign,enabled,receiptEnabled,error}:Props){
 const [name,setName]=useState(''),[phone,setPhone]=useState(''),[product,setProduct]=useState(selected),[details,setDetails]=useState('');
 const item=items.find(p=>p.id===product);
 function chat(){trackGoogleContact('bb_whatsapp_click');const tags=new URLSearchParams(window.location.search);const reference=campaignReference(tags);try{if(process.env.NEXT_PUBLIC_ENABLE_FIRST_PARTY_ANALYTICS==='true'&&localStorage.getItem('bb-analytics-consent')==='yes')void fetch('/api/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event:'enquiry_click',path:'/enquire',source:tags.get('utm_source')||source,campaign:tags.get('utm_campaign')||campaign}),keepalive:true}).catch(()=>{});}catch{}const message=[purchaseMessage(item?.name||context),name.trim()?'Name: '+name.trim():'',phone.trim()?'Telephone: '+phone.trim():'',details.trim()?'Requirements: '+details.trim():'',context&&item?'Also interested in: '+context:'',reference].filter(Boolean).join('\n');window.location.assign(whatsappLink(message));}
 return <form action={submitEnquiry} onSubmit={enabled?undefined:e=>{e.preventDefault();chat();}} className="grid gap-5 rounded-sm border border-white/15 bg-ink p-5 sm:p-7">
  <CampaignFields source={source} campaign={campaign}/><input type="hidden" name="category" value={category}/><input type="hidden" name="reel" value={reel}/>
  {error&&<p role="alert" className="text-sm text-gold">We could not submit your request. Please try again or use WhatsApp below.</p>}
  <div><h2 className="font-display text-2xl">Request your offer</h2><p className="mt-1 text-sm leading-6 text-muted">Tell us how to reach you and what you are interested in.</p></div>
  {context&&<p className="border-l-2 border-gold pl-3 text-sm text-muted">{context}</p>}
  <label className="text-sm">Full name<input name="name" value={name} onChange={e=>setName(e.target.value)} autoComplete="name" required maxLength={100} className={field}/></label>
  <div className={enabled?'grid gap-4 sm:grid-cols-2':'grid gap-4'}><label className="min-w-0 text-sm">Phone / WhatsApp number<input name="phone" type="tel" value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel" required maxLength={30} placeholder="0801 234 5678" className={field}/></label>
  {enabled&&<label className="min-w-0 text-sm">Email address <span className="text-muted">(optional)</span><input name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} placeholder="you@example.com" className={field}/><span className="mt-1 block text-xs leading-5 text-muted">{receiptEnabled?'For your enquiry confirmation.':'An additional way for us to contact you.'}</span></label>}</div>
  <label className="text-sm">Product<select name="product" value={product} onChange={e=>setProduct(e.target.value)} className={field}><option value="">Other products / general request</option>{items.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
  {item?.priceLabel&&<p className="text-sm text-gold">{item.priceLabel}</p>}
  <label className="text-sm">What would you like to order? <span className="text-muted">(optional if selected above)</span><textarea name="message" value={details} onChange={e=>setDetails(e.target.value)} required={!item&&!context} maxLength={1200} rows={3} placeholder="Quantity, colour, delivery location or other requirements" className={field+' resize-y'}/></label>
  {enabled&&<label className="flex items-start gap-2 text-xs leading-5 text-muted"><input type="checkbox" name="consent" className="mt-1"/>Send me future offers (optional; separate from this enquiry).</label>}
  <p className="text-xs leading-5 text-muted">By submitting, you agree that our showroom may use your contact details to respond to this request. <a href="/privacy" className="underline">Privacy notice</a>.</p>
  {enabled?<><Submit/><button type="button" onClick={chat} className={secondaryButton+' w-full'}>Chat on WhatsApp instead</button></>:<><button type="submit" className={purchaseButton+' w-full'}>Continue to WhatsApp</button><button type="button" onClick={chat} className="min-h-11 text-sm text-gold underline">Chat without filling the form</button></>}
 <noscript><p className="text-sm text-gold"><a href={whatsappLink(purchaseMessage(context))}>Continue directly on WhatsApp</a></p></noscript>
 </form>
}
