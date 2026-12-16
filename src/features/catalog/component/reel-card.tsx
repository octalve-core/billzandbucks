"use client";

import { useState } from 'react';
import { Instagram,MessageCircle,Share2,Check,RotateCcw } from 'lucide-react';
import type { CatalogueReel } from '@/lib/video-catalogue';
import { promotion,site,whatsappLink } from '@/lib/site';
import NativeVideo from './native-video';

export default function ReelCard({reel}:{reel:CatalogueReel}){
 const [feedback,setFeedback]=useState('');
 const [revision,setRevision]=useState(0);
 const shareUrl=site.url+'/catalog#reel-'+reel.id;
 const enquiry=whatsappLink(`Hello Billz & Bucks Interiors, please share the price and availability of furniture in this post: ${reel.url}${promotion.enabled?' I am interested in the '+promotion.percent+'% offer.':''}`);
 async function share(){
   try{
     if(navigator.share){await navigator.share({title:site.name+' — '+reel.title,url:shareUrl});return;}
     if(navigator.clipboard){await navigator.clipboard.writeText(shareUrl);setFeedback('Link copied');return;}
   }catch(e){if(e instanceof Error&&e.name==='AbortError')return;}
   setFeedback('Copy link');
 }
 return <article id={'reel-'+reel.id} className="group relative isolate aspect-[9/16] min-w-0 scroll-mt-28 overflow-hidden rounded-md bg-black">
   {reel.video?<NativeVideo src={reel.video} poster={reel.cover} title={reel.title}/>:<iframe key={revision} title={reel.title+' — Instagram '+reel.id} src={reel.url+'embed/'} className="absolute inset-0 size-full border-0 bg-white" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>}
   {!reel.video&&<button type="button" data-reel-replay onClick={()=>setRevision(n=>n+1)} aria-label="Replay or reload this post on the website" title="Replay" className="absolute right-3 top-16 z-30 grid size-11 place-items-center rounded-full bg-black/80 text-white shadow-md hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><RotateCcw size={19} aria-hidden="true"/></button>}
   <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-black/95 via-black/65 to-transparent transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100 motion-reduce:transition-none"/>
   <div data-reel-actions className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-3 transition-all duration-300 sm:p-4 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 motion-reduce:transition-none">
     <div className="mb-2 flex items-center justify-between gap-2 text-white"><p className="truncate text-sm font-medium">{reel.title}</p>{promotion.enabled&&<span className="shrink-0 text-xs font-semibold text-gold">{promotion.percent}% OFF</span>}</div>
     <div className="pointer-events-auto grid grid-cols-[minmax(0,1fr)_44px_44px] gap-2">
       <a href={enquiry} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-1.5 rounded-sm bg-gold px-2 text-center text-xs font-semibold text-ink hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><MessageCircle size={15} aria-hidden="true"/> Enquire now</a>
       <button type="button" onClick={share} aria-label="Share video" className="grid min-h-11 place-items-center rounded-sm bg-white text-black hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">{feedback==='Link copied'?<Check size={17}/>:<Share2 size={17}/>}</button>
       <a href={reel.url} target="_blank" rel="noopener noreferrer" aria-label="Open original post on Instagram" className="grid min-h-11 place-items-center rounded-sm bg-black/65 text-white ring-1 ring-inset ring-white/40 hover:text-gold focus-visible:outline-2 focus-visible:outline-white"><Instagram size={17}/></a>
     </div>
     {feedback&&<div role="status" className="pointer-events-auto mt-2 break-all text-xs text-white">{feedback==='Link copied'?feedback:<input aria-label="Video share link" readOnly value={shareUrl} onFocus={e=>e.currentTarget.select()} className="w-full rounded bg-black/80 p-2 text-white"/>}</div>}
   </div>
 </article>;
}
