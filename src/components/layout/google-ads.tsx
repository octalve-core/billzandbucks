"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { adsConsentKey, canMeasureAds, contactEventForHref, initializeAdsConsent, setAdsMeasurement, trackGoogleContact, trackVerifiedEnquiry } from '@/lib/google-ads';

export default function GoogleAdsMeasurement() {
 const path = usePathname();
 const [available,setAvailable] = useState(false);
 const [consent,setConsent] = useState<'yes'|'no'|null>(null);
 const [preferences,setPreferences] = useState(false);
 useEffect(()=>{
  if(!canMeasureAds()) return;
  initializeAdsConsent();
  try { const value = localStorage.getItem(adsConsentKey); if(value==='yes'||value==='no') setConsent(value); } catch {}
  setAvailable(true);
 },[path]);
 useEffect(()=>{
  if(!available || !consent || !canMeasureAds()) return;
  setAdsMeasurement(consent);
  if(consent!=='yes') return;
  const check = ()=>{
   const marker = document.querySelector<HTMLElement>('[data-bb-verified-enquiry]');
   if(marker?.dataset.bbVerifiedEnquiry) trackVerifiedEnquiry(marker.dataset.bbVerifiedEnquiry);
  };
  check();
  const observer = new MutationObserver(check);
  observer.observe(document.body,{childList:true,subtree:true});
  const click = (event:MouseEvent)=>{
   const link = event.target instanceof Element ? event.target.closest('a') : null;
   const type = contactEventForHref(link?.getAttribute('href')??'');
   if(type) trackGoogleContact(type);
  };
  document.addEventListener('click',click,true);
  return ()=>{observer.disconnect();document.removeEventListener('click',click,true);};
 },[available,consent,path]);
 if(!available) return null;
 function choose(value:'yes'|'no'){
  try { localStorage.setItem(adsConsentKey,value); } catch {}
  setAdsMeasurement(value);
  const withdrawing = consent==='yes' && value==='no';
  setConsent(value);setPreferences(false);
  // Reload on withdrawal to remove the previously loaded container from this page.
  if(withdrawing) window.location.reload();
 }
 return <div className="bg-black px-5 pb-5 text-center text-xs text-muted">
  {(consent===null||preferences)&&<div role="region" aria-label="Advertising measurement preferences" className="fixed bottom-24 left-4 right-4 z-[70] mx-auto max-w-sm rounded-md border border-white/20 bg-panel p-4 text-left shadow-xl sm:bottom-5 sm:left-5 sm:right-auto">
   <p className="font-semibold text-ivory">Advertising preferences</p>
   <p className="mt-2 leading-5">Allow Google to measure ad performance using cookies and website actions? This is optional and does not affect shopping. <Link href="/privacy" className="underline">Privacy notice</Link>.</p>
   <div className="mt-3 grid grid-cols-2 gap-2">
    <button type="button" onClick={()=>choose('no')} className="min-h-11 rounded-sm border border-white/25 px-3 text-ivory">Decline</button>
    <button type="button" onClick={()=>choose('yes')} className="min-h-11 rounded-sm border border-gold px-3 text-gold">Allow measurement</button>
   </div>
  </div>}
  {consent!==null&&<button type="button" onClick={()=>setPreferences(!preferences)} className="min-h-10 underline">Advertising preferences</button>}
 </div>;
}
