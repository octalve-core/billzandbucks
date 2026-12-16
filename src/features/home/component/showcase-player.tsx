"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Pause, Play } from 'lucide-react';

type Props = { video?: string; poster?: string };

export default function ShowcasePlayer({video,poster}: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const manual = useRef<'play'|'pause'|null>(null);
  const [playing,setPlaying] = useState(false);
  const [failed,setFailed] = useState(false);

  useEffect(()=>{
    const el=media.current;
    const container=frame.current;
    if(!el||!container||!video||failed)return;
    el.defaultMuted=true;
    el.muted=true;
    el.loop=true;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData===true;
    const sync=()=>{
      if(!visible.current||document.hidden||manual.current==='pause'||(manual.current!=='play'&&(reduced.matches||saveData))){el.pause();return;}
      void el.play().catch(()=>{});
    };
    const observer=new IntersectionObserver(([entry])=>{
      visible.current=entry.isIntersecting;
      sync();
    },{threshold:0});
    observer.observe(container);
    const motionChanged=()=>{if(reduced.matches)manual.current=null;sync();};
    reduced.addEventListener('change',motionChanged);
    document.addEventListener('visibilitychange',sync);
    return()=>{observer.disconnect();reduced.removeEventListener('change',motionChanged);document.removeEventListener('visibilitychange',sync);el.pause();};
  },[video,failed]);

  function toggle(){
    const el=media.current;if(!el)return;
    if(!el.paused){manual.current='pause';el.pause();}
    else {manual.current='play';void el.play().catch(()=>{});}
  }

  return <section data-home-video-showcase aria-labelledby="showcase-title" className="bg-ink">
    <div className="mx-auto max-w-[1440px] px-5 pt-12 sm:px-10 sm:pt-16 lg:px-16 lg:pt-20">
      <div ref={frame} className="relative isolate flex min-h-[470px] items-end overflow-hidden rounded-xl bg-[#1b1916] sm:min-h-[520px] lg:min-h-[500px] lg:rounded-2xl">
        <div className="absolute inset-0 -z-20 overflow-hidden">
          {poster?<Image src={poster} alt="" fill sizes="(min-width:1440px) 1312px,100vw" className="object-cover object-center"/>:<Image src="/images/living.webp" alt="" fill sizes="(min-width:1440px) 1312px,100vw" className="object-cover object-center"/>}
          {video&&!failed&&<video ref={media} src={video} poster={poster} muted loop playsInline disablePictureInPicture disableRemotePlayback preload="none" aria-label="Billz and Bucks sofa showcase" className="pointer-events-none absolute inset-0 size-full object-cover object-center" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>{const el=media.current;if(el&&visible.current&&!document.hidden&&manual.current!=='pause'){el.currentTime=0;void el.play().catch(()=>setPlaying(false));}else setPlaying(false);}} onError={()=>{setFailed(true);setPlaying(false)}}/>}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-black/15 bg-gradient-to-t from-black/65 via-black/10 to-transparent lg:bg-gradient-to-r lg:from-black/55 lg:via-black/15 lg:via-55% lg:to-transparent"/>
        <div className="w-full max-w-[560px] px-6 pt-48 pb-14 sm:px-10 sm:pb-16 lg:w-[58%] lg:px-12 lg:pt-20 lg:pb-20 xl:px-16">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-gold drop-shadow-md">Made for refined living</p>
          <h2 id="showcase-title" className="max-w-[440px] font-display text-[clamp(1.65rem,2.8vw,2.4rem)] leading-[1.17] tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.65)]">Discover comfort in every detail.</h2>
          <Link href="/catalog" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore our catalogue <ArrowUpRight size={14} aria-hidden="true"/></Link>
        </div>
        {video&&!failed&&<button type="button" onClick={toggle} aria-label={playing?'Pause showcase video':'Play showcase video'} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-white/35 bg-black/50 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:top-5 lg:top-auto lg:bottom-5">{playing?<Pause size={18} aria-hidden="true"/>:<Play size={18} aria-hidden="true"/>}</button>}
      </div>
    </div>
  </section>;
}
