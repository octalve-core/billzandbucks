import Link from 'next/link';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { promotion } from '@/lib/site';
import { claimLabel,purchaseHref,purchaseButton } from '@/lib/purchase';

export default function Enquiry(){
  return <div className="self-start overflow-hidden rounded-xl bg-[#735c47] px-6 py-7 text-white sm:px-9 sm:py-9">
    <div className="flex items-center justify-between gap-3"><p className="text-xs font-semibold uppercase tracking-[.17em] text-white/85">{promotion.enabled?'Special offer':'Explore our collections'}</p><ShoppingBag size={22} strokeWidth={1.5} aria-hidden="true"/></div>
    <h3 className="mt-4 font-display text-3xl leading-tight tracking-tight sm:text-4xl">{promotion.enabled?`${promotion.percent}% off all products.`:'Make it yours.'}</h3>
    <p className="mt-3 max-w-sm text-sm leading-6 text-white/90">Find the perfect pieces for your home.</p>
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link href={purchaseHref()} className={purchaseButton+' flex-1'}>{claimLabel}<ArrowUpRight size={16} aria-hidden="true"/></Link>
      <Link href="/catalog" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-sm border border-white/50 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">View catalogue <ArrowUpRight size={15} aria-hidden="true"/></Link>
    </div>
  </div>;
}
