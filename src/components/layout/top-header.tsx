import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { promotion } from '@/lib/site';
export default function TopHeader() {
  if (!promotion.enabled) return null;
  return <div className="bg-gold px-4 py-2.5 text-center text-ink"><Link href="/offers" className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-bold tracking-[.09em] sm:text-xs"><span>{promotion.label}</span><span className="hidden font-normal tracking-normal sm:inline">Refresh your space for less.</span><span className="inline-flex items-center gap-1 border-b border-ink/60 pb-px tracking-normal">Shop the offer <ArrowRight size={13}/></span></Link></div>;
}
