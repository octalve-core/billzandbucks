"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Instagram,Play,MessageCircle,Share2,ArrowUpRight,X,Check } from 'lucide-react';
import type { CatalogueReel } from '@/lib/video-catalogue';
import { promotion,site,whatsappLink } from '@/lib/site';

type Props={reel:CatalogueReel;active:boolean;onPlay:()=>void;onStop:()=>void};
export default function ReelCard({reel,active,onPlay,onStop}:Props){
 const [feedback,setFeedback]=useState('');
 const shareUrl=site.url+'/catalog#reel-'+reel.id;
 const enquiry=whatsappLink(`Hello Billz & Bucks Interiors, I saw this furniture showcase on your video catalogue: ${reel.url}\nI am interested in an item shown in this video. Please help me with its price and availability.${promotion.enabled?' I would also like to know about the '+promotion.percent+'% offer.':''}`);
 async function share(){
   try{
     if(navigator.share){await navigator.share({title:site.name+' — '+reel.title,url:shareUrl});return;}
     if(navigator.clipboard){await navigator.clipboard.writeText(shareUrl);setFeedback('Link copied');return;}
     setFeedback('Copy the address from the link below.');
   }catch(e){if(e instanceof Error&&e.name==='AbortError')return;setFeedback('Use the direct link below to share.');}
 }
 return <article id={'reel-'+reel.id} className="group min-w-0 scroll-mt-28 overflow-hidden border border-white/10 bg-panel">
   <div className="relative isolate aspect-[9/16] overflow-hidden bg-[#211e1a]">
     {active?<iframe key={reel.id} title={reel.title+' — Instagram '+reel.id} src={reel.url+'embed/'} className="absolute inset-0 size-full border-0 bg-white" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:
     <button type="button" onClick={onPlay} aria-label={'Load Instagram video '+reel.id} className="absolute inset-0 flex size-full flex-col items-center justify-center gap-4 overflow-hidden p-4 text-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold">
       {reel.cover?<Image src={reel.cover} alt="" fill sizes="(min-width:1024px) 25vw,(min-width:640px) 50vw,100vw" className="-z-20 object-cover"/>:<div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-br from-[#332b23] via-[#201d19] to-[#111111]"/>}
       <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/20"/>
       <Instagram size={22} strokeWidth={1.5} className="absolute left-4 top-4 text-gold" aria-hidden="true"/>
       <span className="text-[10px] font-medium uppercase tracking-[.2em] text-gold">Billz & Bucks Interiors</span>
       <span className="flex size-14 items-center justify-center rounded-full border border-white/55 bg-black/25 text-white transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink"><Play size={24} className="ml-1" fill="currentColor" aria-hidden="true"/></span>
       <span className="font-display text-xl text-white">{reel.title}</span><span className="text-xs text-white/70">Tap to load Instagram video</span>
     </button>}
     {!active&&<div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent"/>}
     {active&&<button type="button" onClick={onStop} aria-label="Close video" className="absolute right-2 top-2 z-10 flex size-10 items-center justify-center rounded-full bg-black/85 text-white focus-visible:outline-2 focus-visible:outline-gold"><X size={19}/></button>}
   </div>
   <div className="relative bg-gradient-to-b from-[#191816] to-black p-3 sm:p-4">
     <p className="text-xs font-medium text-ivory">{reel.title}</p>
     <p className="mt-1 truncate text-[11px] text-muted">@billz_and_bucks_interiors</p>
     <div className="mt-3 grid grid-cols-[minmax(0,1fr)_44px] gap-2 lg:opacity-90 lg:transition-opacity lg:group-hover:opacity-100 lg:group-focus-within:opacity-100 motion-reduce:transition-none">
       <a href={enquiry} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 bg-gold px-2 text-xs font-semibold text-ink transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"><MessageCircle size={16} aria-hidden="true"/> Enquire now</a>
       <button type="button" onClick={share} aria-label="Share video catalogue item" className="flex min-h-11 items-center justify-center border border-white/25 text-ivory hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-gold">{feedback==='Link copied'?<Check size={17}/>:<Share2 size={17}/>}</button>
     </div>
     <a href={reel.url} target="_blank" rel="noopener noreferrer" className="mt-2 flex min-h-10 items-center justify-between gap-1 text-xs text-muted hover:text-gold focus-visible:outline-2 focus-visible:outline-gold">View on Instagram <ArrowUpRight size={14} aria-hidden="true"/></a>
     {feedback&&<div role="status" className="mt-1 text-xs text-gold">{feedback}{feedback!=='Link copied'&&<a className="mt-1 block break-all underline" href={shareUrl}>{shareUrl}</a>}</div>}
   </div>
 </article>;
}
