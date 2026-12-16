"use client";
import { useEffect,useRef,useState } from 'react';
import { Play,Pause,Volume2,VolumeX } from 'lucide-react';

export default function NativeVideo({src,poster,title}:{src:string;poster?:string;title:string}){
 const ref=useRef<HTMLVideoElement>(null);
 const manual=useRef(false);
 const [playing,setPlaying]=useState(false);
 const [muted,setMuted]=useState(true);
 useEffect(()=>{
   const el=ref.current;if(!el)return;
   const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
   const dataSaver=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
   const observer=new IntersectionObserver(([entry])=>{
     if(!entry.isIntersecting){el.pause();return;}
     if(!manual.current&&!reduce.matches&&!dataSaver&&document.visibilityState==='visible')void el.play().catch(()=>{});
   },{threshold:.6});
   observer.observe(el);
   const visibility=()=>{if(document.hidden)el.pause();else if(!manual.current&&!reduce.matches&&!dataSaver&&el.getBoundingClientRect().top<window.innerHeight*.6&&el.getBoundingClientRect().bottom>window.innerHeight*.4)void el.play().catch(()=>{});};
   const motion=()=>{if(reduce.matches)el.pause();};
   document.addEventListener('visibilitychange',visibility);reduce.addEventListener('change',motion);
   return()=>{observer.disconnect();document.removeEventListener('visibilitychange',visibility);reduce.removeEventListener('change',motion);el.pause();};
 },[src]);
 function toggle(){const el=ref.current;if(!el)return;if(el.paused){manual.current=false;void el.play().catch(()=>{});}else{manual.current=true;el.pause();}}
 return <><video ref={ref} src={src} poster={poster} muted={muted} loop playsInline preload="none" aria-label={title} className="absolute inset-0 size-full object-cover" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/><div className="absolute right-3 top-3 z-20 flex gap-2"><button type="button" aria-label={playing?'Pause video':'Play video'} onClick={toggle} className="grid size-11 place-items-center rounded-full bg-black/65 text-white focus-visible:outline-2 focus-visible:outline-gold">{playing?<Pause size={18}/>:<Play size={18}/>}</button><button type="button" aria-label={muted?'Unmute video':'Mute video'} onClick={()=>setMuted(v=>!v)} className="grid size-11 place-items-center rounded-full bg-black/65 text-white focus-visible:outline-2 focus-visible:outline-gold">{muted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button></div></>;
}
