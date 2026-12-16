import Link from 'next/link';
import { Phone, ChevronDown, PlayCircle, ArrowUpRight } from 'lucide-react';
import PhoneLinks from '@/components/shared/phone-links';

export default function MoreOptions(){
  return <section data-offer-more-options aria-labelledby="more-options-heading" className="mt-10 rounded-xl bg-[#735c47] px-5 py-9 text-white sm:mt-14 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
    <div className="grid items-center gap-7 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div>
        <h3 id="more-options-heading" className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">Discover even more.</h3>
        <p className="mt-3 max-w-lg text-sm leading-7 text-white/90 sm:text-base">Looking for something else? Call our showroom or explore more products in our video catalogue.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <details className="group min-w-0 sm:col-start-1 sm:row-start-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-center gap-2 rounded-sm bg-black px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white [&::-webkit-details-marker]:hidden"><Phone size={18} aria-hidden="true"/>Call now<ChevronDown size={16} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"/></summary>
          <div data-offer-call-options className="mt-3 rounded-sm border border-white/20 bg-ink p-4">
            <p className="mb-2 text-xs font-medium text-ivory">Choose a number to call</p>
            <PhoneLinks/>
          </div>
        </details>
        <Link href="/catalog" className="flex min-h-14 self-start items-center justify-center gap-2 rounded-sm bg-ivory px-4 py-3 text-center text-sm font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:col-start-2 sm:row-start-1 lg:col-start-1 lg:row-start-2 xl:col-start-2 xl:row-start-1"><PlayCircle size={19} className="shrink-0" aria-hidden="true"/>Watch product videos<ArrowUpRight size={15} className="shrink-0" aria-hidden="true"/></Link>
      </div>
    </div>
  </section>;
}
