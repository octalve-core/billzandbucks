"use client";
import { useEffect,useState } from 'react';
import { usePathname } from 'next/navigation';
const consentKey='bb-analytics-consent';
const enabled=process.env.NEXT_PUBLIC_ENABLE_FIRST_PARTY_ANALYTICS==='true';
const valid=(v:string|null,max:number)=>v&&/^[a-zA-Z0-9_-]+$/.test(v)&&v.length<=max?v:'';
export default function Marketing(){
 const path=usePathname();const [consent,setConsent]=useState<'yes'|'no'|null>(null);const [ready,setReady]=useState(false);
 useEffect(()=>{if(!enabled)return;try{const c=localStorage.getItem(consentKey);if(c==='yes'||c==='no')setConsent(c);}catch{}setReady(true)},[]);
 useEffect(()=>{if(!enabled||consent!=='yes')return;const q=new URLSearchParams(window.location.search);let source=valid(q.get('utm_source'),40),campaign=valid(q.get('utm_campaign'),80);try{if(source)sessionStorage.setItem('bb-source',source);if(campaign)sessionStorage.setItem('bb-campaign',campaign);source=source||sessionStorage.getItem('bb-source')||'direct';campaign=campaign||sessionStorage.getItem('bb-campaign')||''}catch{}
 const send=(event:string)=>{void fetch('/api/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,path,source,campaign}),keepalive:true}).catch(()=>{})};
 send(path.startsWith('/products/')?'product_view':'page_view');
 const click=(e:MouseEvent)=>{const link=e.target instanceof Element?e.target.closest('a'):null;const href=link?.getAttribute('href')??'';if(href.startsWith('tel:'))send('call_click');else if(href.startsWith('https://wa.me/234')||href.startsWith('/enquire'))send('enquiry_click')};
 document.addEventListener('click',click,true);return()=>document.removeEventListener('click',click,true);
 },[path,consent]);
 if(!enabled||!ready)return null;
 function choose(value:'yes'|'no'){setConsent(value);try{localStorage.setItem(consentKey,value);if(value==='no'){sessionStorage.removeItem('bb-source');sessionStorage.removeItem('bb-campaign')}}catch{}}
 return <div className="bg-black px-5 pb-5 text-center text-xs text-muted">{consent===null?<div role="region" aria-label="Analytics preferences" className="mx-auto max-w-3xl border border-white/15 p-3"><p>Allow optional website analytics to help us understand how visitors discover our interior products? You can change this choice at any time.</p><div className="mt-2 flex justify-center gap-3"><button type="button" onClick={()=>choose('yes')} className="border border-gold px-4 py-2 text-gold">Allow analytics</button><button type="button" onClick={()=>choose('no')} className="border border-white/25 px-4 py-2">Decline</button></div></div>:<button type="button" onClick={()=>{choose('no');setConsent(null)}} className="underline">Analytics preferences</button>}</div>;
}
