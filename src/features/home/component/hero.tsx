"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle, MapPin } from 'lucide-react';
import { promotion, whatsappLink } from '@/lib/site';

const slides = [
  { label: 'Living room collection', title: 'Exceptional spaces. Timeless living.', copy: 'Discover beautifully considered furniture for the way you live, right here in Abuja.', image: '/images/living.webp', alt: 'Cream sofas, sculptural seating and warm timber details in a contemporary living room', href: '/collections/living-room' },
  { label: 'Bedroom collection', title: 'A quieter kind of luxury.', copy: 'Create your own sanctuary with coordinated bedroom furniture and understated elegance.', image: '/images/bedroom.webp', alt: 'Neutral upholstered bed with coordinating bedroom furniture', href: '/collections/bedroom' },
  { label: 'Dining collection', title: 'Make every gathering special.', copy: 'Bring people together around refined dining tables and comfortable seating.', image: '/images/dining-light.webp', alt: 'Elegant light dining table and upholstered chairs with a matching sideboard', href: '/collections/dining-room' },
] as const;
const control = 'flex size-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none';

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<readonly number[]>([0]);
  const photo = useRef<HTMLDivElement>(null);
  const touch = useRef<{x:number;y:number} | null>(null);
  const slide = slides[index];
  const change = (delta: number) => setIndex(i => (i + delta + slides.length) % slides.length);

  useEffect(() => {
    if (index === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = photo.current?.animate([{opacity: 0.82}, {opacity: 1}], {duration: 240, easing: 'ease-out'});
    return () => animation?.cancel();
  }, [index]);

  return <section aria-label="Featured furniture collections" aria-roledescription="carousel" className="overflow-hidden border-b border-white/10 bg-[#1b1916]">
    <div className="mx-auto grid max-w-[1920px] lg:grid-cols-[minmax(0,37fr)_minmax(0,63fr)] lg:items-stretch">
      <div ref={photo} className="relative order-first aspect-[1494/992] w-full touch-pan-y overflow-hidden bg-[#25221e] lg:order-last lg:my-auto"
        onTouchStart={e => { const t=e.touches[0]; touch.current={x:t.clientX,y:t.clientY}; }}
        onTouchEnd={e => { const start=touch.current; touch.current=null; if(!start)return; const t=e.changedTouches[0]; const dx=t.clientX-start.x, dy=t.clientY-start.y; if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5)change(dx<0?1:-1); }}
        onTouchCancel={() => {touch.current=null;}}>
        {slides.map((item,i) => (i===index || loaded.includes(i)) && <Image key={item.image} src={item.image} alt={i===index?item.alt:''} aria-hidden={i!==index} fill
          sizes="(min-width: 1920px) 1210px, (min-width: 1024px) 63vw, 100vw" preload={i===0} loading={i===0?undefined:'eager'}
          onLoad={() => setLoaded(previous => previous.includes(i)?previous:[...previous,i])}
          className={`object-contain transition-opacity duration-300 motion-reduce:transition-none ${i===index?'opacity-100 z-10':'opacity-0 pointer-events-none'}`}/>)}
        <span className="absolute right-4 bottom-4 z-20 bg-black/65 px-3 py-2 text-[11px] font-medium tabular-nums tracking-widest text-white sm:right-6 sm:bottom-6">0{index+1} / 0{slides.length}</span>
      </div>
      <div className="flex min-w-0 flex-col justify-center px-5 pt-6 pb-6 sm:px-10 sm:py-9 lg:px-8 lg:py-10 xl:px-14 2xl:px-20">
        <div aria-live="polite" aria-atomic="true" className="min-w-0">
          {promotion.enabled && <p className="mb-4 inline-flex border border-gold/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.12em] text-gold">{promotion.percent}% off all products</p>}
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.22em] text-muted">{slide.label}</p>
          <h1 className="max-w-xl font-display text-[clamp(2.15rem,6vw,3.65rem)] leading-[1.07] tracking-[-.04em] text-ivory lg:text-[clamp(2.3rem,3.45vw,4.4rem)]">{slide.title}</h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted sm:text-base sm:leading-7">{slide.copy}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={slide.href} className="inline-flex min-h-12 items-center justify-center gap-3 bg-gold px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">Explore collection <ArrowUpRight size={17} aria-hidden="true"/></Link>
          <a href={whatsappLink(`Hello Billz & Bucks Interiors, I am interested in your ${slide.label.toLowerCase()}${promotion.enabled?` and the ${promotion.percent}% offer`:''}. Please share prices and availability.`)} className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/25 px-4 py-3 text-sm font-medium text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"><MessageCircle size={17} aria-hidden="true"/> Ask for price</a>
        </div>
        <Link href="/contact" className="mt-5 inline-flex w-fit items-center gap-2 text-xs text-muted hover:text-gold"><MapPin size={15} className="text-gold" aria-hidden="true"/> Wuse 2, Abuja, Nigeria</Link>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 lg:mt-8">
          <div className="flex gap-2"><button type="button" onClick={()=>change(-1)} aria-label="Previous slide" className={control}><ArrowLeft size={19} aria-hidden="true"/></button><button type="button" onClick={()=>change(1)} aria-label="Next slide" className={control}><ArrowRight size={19} aria-hidden="true"/></button></div>
          <div className="flex items-center gap-1" aria-label="Choose a collection">{slides.map((item,i)=><button key={item.image} type="button" aria-label={`Show ${item.label.toLowerCase()}`} aria-current={i===index?'true':undefined} onClick={()=>setIndex(i)} className="flex size-11 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-gold"><span className={`h-[3px] w-8 transition-colors ${i===index?'bg-gold':'bg-white/30'}`}/></button>)}</div>
        </div>
      </div>
    </div>
  </section>;
}
