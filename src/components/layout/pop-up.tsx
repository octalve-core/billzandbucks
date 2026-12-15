"use client";

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';
import { promotion } from '@/lib/site';

export default function PromotionPopup() {
  const pathname = usePathname();
  const [visible,setVisible] = useState(false);
  useEffect(() => {
    if (!promotion.enabled || pathname !== '/') return;
    const key = `bb-promo-${promotion.id}`;
    try { if(sessionStorage.getItem(key))return; } catch {}
    let elapsed=false, shown=false;
    const show = () => {
      if(shown || !elapsed || window.scrollY < 180) return;
      shown=true; setVisible(true);
      try { sessionStorage.setItem(key,'shown'); } catch {}
      window.removeEventListener('scroll',show);
    };
    const timer=window.setTimeout(()=>{elapsed=true;show();},8000);
    window.addEventListener('scroll',show,{passive:true});
    return ()=>{window.clearTimeout(timer);window.removeEventListener('scroll',show);setVisible(false);};
  },[pathname]);

  if(!promotion.enabled || pathname!=='/' || !visible)return null;
  return <aside aria-label="Current furniture offer" className="fixed bottom-5 left-3 z-40 w-[min(300px,calc(100vw-86px))] overflow-hidden rounded-lg border border-gold/35 bg-ink text-ivory shadow-2xl sm:bottom-7 sm:left-7 sm:w-[350px]">
    <div className="flex items-center gap-3 p-3 pr-9"><Image src="/images/living.webp" alt="" width={88} height={60} sizes="88px" className="h-[60px] w-[78px] shrink-0 rounded-sm object-cover sm:w-[88px]"/><div className="min-w-0"><p className="font-display text-xl leading-tight text-gold">{promotion.percent}% off</p><p className="mt-1 text-xs leading-5 text-ivory">All furniture collections</p><Link href="/shop" onClick={()=>setVisible(false)} className="mt-1 inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-gold hover:underline focus-visible:outline-2 focus-visible:outline-gold">Explore offer <ArrowRight size={14} aria-hidden="true"/></Link></div></div>
    <button type="button" aria-label="Dismiss offer" onClick={()=>setVisible(false)} className="absolute right-1 top-1 flex size-9 items-center justify-center rounded-full text-muted hover:text-white focus-visible:outline-2 focus-visible:outline-gold"><X size={17} aria-hidden="true"/></button>
  </aside>;
}
