"use client";

import { useEffect,useState } from 'react';
import { Instagram } from 'lucide-react';
import ReelCard from './reel-card';
import { catalogueReels } from '@/lib/video-catalogue';
import { site } from '@/lib/site';

const pageSize=8;
export default function Gallery(){
 const [count,setCount]=useState(pageSize);
 const [active,setActive]=useState<string|null>(null);
 useEffect(()=>{
   const id=window.location.hash.slice(6);
   const index=catalogueReels.findIndex(r=>r.id===id);
   if(index>=pageSize)setCount(Math.ceil((index+1)/pageSize)*pageSize);
 },[]);
 useEffect(()=>{const id=window.location.hash.slice(1);if(id.startsWith('reel-'))document.getElementById(id)?.scrollIntoView({block:'start'});},[count]);
 return <section className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
   <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
     <div><p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-gold">Discover more furniture</p><h2 className="font-display text-3xl tracking-tight sm:text-4xl">Explore our showroom in motion.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Browse videos from Billz & Bucks Interiors. See something you love? Enquire about any piece in the video and our Abuja showroom team can assist with prices and availability.</p></div>
     <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 border border-gold/60 px-4 text-sm text-gold hover:bg-gold hover:text-ink"><Instagram size={17} aria-hidden="true"/> Follow on Instagram</a>
   </div>
   <p className="mb-4 text-xs leading-5 text-muted">Videos are hosted by Instagram. Select a video to load it; Instagram may use cookies and process your device information. Only one video is loaded at a time.</p>
   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
     {catalogueReels.slice(0,count).map(reel=><ReelCard key={reel.id} reel={reel} active={active===reel.id} onPlay={()=>setActive(reel.id)} onStop={()=>setActive(null)}/>)}
   </div>
   {!catalogueReels.length&&<p className="py-8 text-muted">More showroom videos will be added soon.</p>}
   {count<catalogueReels.length&&<div className="mt-8 text-center"><button type="button" onClick={()=>setCount(c=>c+pageSize)} className="min-h-12 border border-gold px-6 text-sm font-medium text-gold hover:bg-gold hover:text-ink">Show more videos</button></div>}
 </section>;
}
