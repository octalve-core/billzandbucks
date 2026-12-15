import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import CollectionGrid from '@/components/shared/collection-grid';
export default function Collections() { return <section id="collections" className="scroll-mt-28 bg-panel"><div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-10 lg:px-16 lg:py-20"><div className="mb-8 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-3 text-xs font-semibold tracking-[.2em] text-gold">EXPLORE BY ROOM</p><h2 className="font-display text-4xl tracking-tight sm:text-5xl">Our collections</h2></div><Link href="/collections" className="inline-flex items-center gap-2 border-b border-gold pb-1 text-sm text-gold">All collections <ArrowUpRight size={15}/></Link></div><CollectionGrid/></div></section>; }
