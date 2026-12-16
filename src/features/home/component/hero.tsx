"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
const slides = [
  { label: 'THE LIVING COLLECTION', title: 'Exceptional spaces. Timeless living.', copy: 'Discover furniture, décor and finishing touches that bring elegance and character to your home.', image: '/images/living.webp', alt: 'Contemporary living room with cream sofas and warm timber details', href: '/collections/living-room' },
  { label: 'THE BEDROOM COLLECTION', title: 'A quieter kind of luxury.', copy: 'Thoughtfully composed furniture for the most personal space in your home.', image: '/images/bedroom.webp', alt: 'Neutral bedroom with upholstered bed and coordinating furniture', href: '/collections/bedroom' },
  { label: 'THE DINING COLLECTION', title: 'Make every gathering special.', copy: 'Discover beautifully considered dining furniture for everyday moments and occasions.', image: '/images/dining-light.webp', alt: 'Elegant dining room with upholstered chairs and a pale dining table', href: '/collections/dining-room' },
] as const;
const slideDuration = 4000;
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(motion.matches);
    const syncVisibility = () => setVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    motion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      motion.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);
  const rotating = visible && !reducedMotion && !paused && !hovered && !focused;
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % slides.length), slideDuration);
    return () => window.clearTimeout(timer);
  }, [index, rotating]);
  const slide = slides[index];
  const change = (delta: number) => setIndex(i => (i + delta + slides.length) % slides.length);
  return <section data-home-hero data-slide-duration={slideDuration} aria-label="Featured interior collections" aria-roledescription="carousel" onPointerEnter={e => { if(e.pointerType==='mouse') setHovered(true); }} onPointerLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={e => { if(!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }} className="relative isolate overflow-hidden bg-[#211e1a]">
    <div className="relative mx-auto max-w-[1920px] lg:min-h-[min(660px,56vw)]">
      <div className="relative aspect-[1600/1062] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[79%]">
        <Image key={slide.image} src={slide.image} alt={slide.alt} fill sizes="(min-width: 1024px) 79vw, 100vw" preload={index === 0} className="object-contain object-right-bottom lg:object-right"/>
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#211e1a]/35 to-transparent lg:bg-linear-to-r lg:from-[#211e1a] lg:via-[#211e1a]/15 lg:to-transparent"/>
      </div>
      <div className="relative mx-auto flex max-w-[1536px] flex-col justify-center px-5 pt-6 pb-24 sm:px-10 lg:min-h-[min(660px,56vw)] lg:px-16 lg:py-24 xl:px-24">
        <div aria-live={rotating?"off":"polite"} className="max-w-[530px] lg:w-[45%] lg:drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]"><p className="mb-4 text-[11px] font-bold tracking-[.22em] text-gold sm:text-xs">{slide.label}</p><h1 className="font-display text-[clamp(2.45rem,5vw,5rem)] leading-[1.04] tracking-[-.035em] text-white">{slide.title}</h1><p className="mt-5 max-w-[420px] text-sm leading-7 text-ivory sm:text-base lg:text-lg">{slide.copy}</p><Link href={slide.href} className="mt-7 inline-flex items-center gap-4 bg-gold px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-ivory">Shop collection <ArrowUpRight size={17}/></Link></div>
        <div className="absolute inset-x-5 bottom-6 flex items-center justify-between gap-1 sm:inset-x-10 lg:inset-x-16 xl:inset-x-24"><div className="flex gap-2"><button type="button" onClick={() => change(-1)} aria-label="Previous slide" className="flex size-10 items-center justify-center border border-white/35 bg-black/30 text-white hover:bg-gold hover:text-ink"><ArrowLeft size={18}/></button><button type="button" onClick={() => change(1)} aria-label="Next slide" className="flex size-10 items-center justify-center border border-white/35 bg-black/30 text-white hover:bg-gold hover:text-ink"><ArrowRight size={18}/></button>{!reducedMotion&&<button type="button" onClick={() => setPaused(p => !p)} aria-label={paused?'Resume automatic slides':'Pause automatic slides'} title={paused?'Resume slideshow':'Pause slideshow'} className="flex size-10 items-center justify-center border border-white/35 bg-black/30 text-white hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">{paused?<Play size={16} aria-hidden="true"/>:<Pause size={16} aria-hidden="true"/>}</button>}</div><div className="flex gap-2">{slides.map((s,i) => <button key={s.image} type="button" aria-label={`Show ${s.label.toLowerCase()}`} aria-current={index === i ? 'true' : undefined} onClick={() => setIndex(i)} className="flex size-9 items-center justify-center"><span className={`h-[3px] w-7 ${index === i ? 'bg-gold' : 'bg-white/50'}`}/></button>)}</div><p className="hidden text-xs tabular-nums tracking-[.2em] text-white sm:block">0{index+1} / 0{slides.length}</p></div>
      </div>
    </div>
  </section>;
}
