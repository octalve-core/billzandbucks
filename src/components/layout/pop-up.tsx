"use client";
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { promotion } from '@/lib/site';
export default function PromotionPopup() {
  const ref = useRef<HTMLDialogElement>(null);
  const path=usePathname();
  useEffect(() => {
    if (!promotion.enabled || path!=='/' || /(?:utm_source|utm_campaign|gclid|fbclid|gbraid|wbraid)=/.test(window.location.search)) return;
    const key = `bb-promo-${promotion.id}`;
    try { if (sessionStorage.getItem(key)) return; } catch { /* storage can be unavailable */ }
    const timer = window.setTimeout(() => { const dialog = ref.current; if (!dialog || dialog.open) return; dialog.showModal(); try { sessionStorage.setItem(key, 'shown'); } catch { /* continue without storage */ } }, 1400);
    return () => window.clearTimeout(timer);
  }, [path]);
  if (!promotion.enabled || path!=='/') return null;
  return <dialog ref={ref} aria-labelledby="promo-title" onClick={e => { if (e.target === e.currentTarget) ref.current?.close(); }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_32px)] max-w-[510px] overflow-y-auto rounded-xl bg-ivory p-0 text-ink shadow-2xl backdrop:bg-black/75">
    <div className="relative"><div className="relative aspect-[16/9]"><Image src="/images/living.webp" alt="Contemporary living room collection" fill sizes="(max-width: 540px) 95vw, 510px" className="object-cover object-bottom"/></div><button type="button" autoFocus aria-label="Close promotion" onClick={() => ref.current?.close()} className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-white text-ink shadow-md hover:bg-gold"><X size={20}/></button><div className="px-6 py-7 text-center sm:px-10 sm:py-9"><p className="text-[11px] font-bold tracking-[.18em] text-[#795b35]">EXCLUSIVE OFFER</p><p className="mt-2 font-display text-5xl leading-none sm:text-6xl">{promotion.percent}% OFF</p><h2 id="promo-title" className="mt-3 text-xl font-semibold">All products</h2><p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-neutral-600">{promotion.title} Discover a more refined way to live.</p><Link href="/offers" onClick={() => ref.current?.close()} className="mt-6 inline-flex items-center gap-3 bg-ink px-7 py-3.5 text-sm font-bold text-gold hover:bg-neutral-800">Shop the offer <ArrowRight size={16}/></Link><button type="button" onClick={() => ref.current?.close()} className="mx-auto mt-4 block p-2 text-xs text-neutral-600 underline underline-offset-4">Continue browsing</button></div></div>
  </dialog>;
}
