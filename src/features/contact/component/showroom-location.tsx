import 'server-only';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Image from 'next/image';
import { ChevronRight, Navigation } from 'lucide-react';
import { site, mapLink, showroomMapEmbed } from '@/lib/site';

export default function ShowroomLocation(){
  // This contact page is statically rendered. A real, supplied mall photograph
  // replaces the labelled product preview on the next build.
  const hasMallPhoto=existsSync(join(process.cwd(),'public','images','drip-mall.webp'));
  return <section id="showroom-location" data-showroom-location aria-labelledby="showroom-location-heading" className="mx-auto max-w-[1440px] scroll-mt-28 px-5 pb-16 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
    <div className="mb-7 sm:mb-9">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-gold">Visit our showroom</p>
      <h2 id="showroom-location-heading" className="font-display text-3xl tracking-tight sm:text-4xl">Showroom address</h2>
      <address className="mt-3 max-w-2xl text-sm not-italic leading-7 text-muted sm:text-base">{site.address}</address>
    </div>
    <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-panel lg:h-[560px] lg:grid-cols-2">
      <div data-showroom-photo className="relative aspect-[4/3] min-w-0 overflow-hidden bg-ink lg:aspect-auto">
        <Image src={hasMallPhoto?'/images/drip-mall.webp':'/videos/showroom-graded-poster.webp'} alt={hasMallPhoto?'Exterior of Drip Mall on Aminu Kano Crescent in Wuse 2, Abuja':'A sofa featured in the Billz & Bucks Interiors video catalogue'} fill sizes="(min-width:1440px) 656px,(min-width:1024px) 50vw,100vw" className="object-cover object-center"/>
        {!hasMallPhoto&&<span className="absolute bottom-4 left-4 rounded-sm bg-black/75 px-3 py-2 text-xs text-white">A look at our collection</span>}
      </div>
      <div className="grid min-w-0 grid-rows-[minmax(300px,1fr)_minmax(56px,auto)] lg:min-h-0 lg:grid-rows-[9fr_1fr]">
        <div data-showroom-map className="relative min-h-[300px] overflow-hidden bg-[#e6e3dc] lg:min-h-0">
          <iframe title="Google Maps — Drip Mall, Wuse 2, Abuja" src={showroomMapEmbed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="absolute inset-0 block h-full w-full border-0"/>
        </div>
        <a data-showroom-directions href={mapLink} target="_blank" rel="noopener noreferrer" className="group flex min-h-14 items-center justify-between gap-3 border-t border-white/10 bg-panel px-5 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold sm:px-7 sm:text-base">
          <span className="flex min-w-0 items-center gap-3"><Navigation size={19} className="shrink-0" aria-hidden="true"/>Get driving directions</span><ChevronRight size={21} className="shrink-0" aria-hidden="true"/>
        </a>
      </div>
    </div>
  </section>;
}
