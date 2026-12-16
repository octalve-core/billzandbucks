"use client";

import { useEffect,useState } from 'react';
import ReelCard from './reel-card';
import { catalogueReels } from '@/lib/video-catalogue';

const pageSize=16;
export default function Gallery(){
 const [count,setCount]=useState(pageSize);
 useEffect(()=>{
   const id=window.location.hash.slice(6);
   const index=catalogueReels.findIndex(r=>r.id===id);
   if(index>=pageSize)setCount(Math.ceil((index+1)/pageSize)*pageSize);
 },[]);
 useEffect(()=>{const id=window.location.hash.slice(1);if(id.startsWith('reel-'))document.getElementById(id)?.scrollIntoView({block:'start'});},[count]);
 return <section aria-label="Interior product videos" className="mx-auto max-w-[1600px] px-5 pb-20 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28">
   <div className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
     {catalogueReels.slice(0,count).map(reel=><ReelCard key={reel.id} reel={reel}/>)}
   </div>
   {!catalogueReels.length&&<p className="py-8 text-muted">More interior products arriving soon.</p>}
   {count<catalogueReels.length&&<div className="mt-12 text-center"><button type="button" onClick={()=>setCount(c=>c+pageSize)} className="min-h-12 border border-gold px-6 text-sm font-medium text-gold hover:bg-gold hover:text-ink">Show more</button></div>}
 </section>;
}
