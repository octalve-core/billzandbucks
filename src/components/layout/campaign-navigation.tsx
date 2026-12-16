"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { campaignParams,campaignReference } from '@/lib/campaign';

export default function CampaignNavigation(){
 const router=useRouter();
 useEffect(()=>{
  function onClick(event:MouseEvent){
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const link=event.target instanceof Element?event.target.closest('a'):null;
   if(!link||link.hasAttribute('download'))return;
   const current=new URL(window.location.href),tags=campaignParams(current.searchParams);
   if(!tags.size)return;
   const raw=link.getAttribute('href');if(!raw||raw.startsWith('#'))return;
   let next:URL;try{next=new URL(raw,current);}catch{return;}
   if(next.origin===current.origin&&(next.pathname==='/'||/^\/(?:offers|shop|collections|catalog|products|enquire|contact|about)(?:\/|$)/.test(next.pathname))){
    if(link.target&&link.target!=='_self')return;
    let changed=false;for(const [key,value] of tags){if(!next.searchParams.has(key)){next.searchParams.set(key,value);changed=true;}}
    if(!changed)return;
    event.preventDefault();router.push(next.pathname+next.search+next.hash);
   }else if(next.origin==='https://wa.me'&&next.pathname==='/2348101168366'){
    const reference=campaignReference(tags),message=next.searchParams.get('text')||'';
    if(reference&&!message.includes('Ad source:')){next.searchParams.set('text',message+'\n'+reference);link.href=next.href;}
   }
  }
  document.addEventListener('click',onClick,true);return()=>document.removeEventListener('click',onClick,true);
 },[router]);
 return null;
}
