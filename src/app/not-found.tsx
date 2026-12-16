import Link from 'next/link';
import { Armchair, ArrowUpRight, Home, MessageCircle } from 'lucide-react';
import { site } from '@/lib/site';
import { offerPath,offerLabel,purchaseButton,secondaryButton,purchaseWhatsApp } from '@/lib/purchase';

export default function NotFound(){
  return <section data-interior-not-found aria-labelledby="missing-page-heading" className="relative isolate mx-auto flex min-h-[min(70vh,620px)] max-w-[1440px] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center sm:px-10 sm:py-24">
    <div aria-hidden="true" className="relative mb-6 grid size-28 place-items-center rounded-full border border-gold/25 bg-panel text-gold sm:size-32">
      <Armchair size={60} strokeWidth={1.15}/>
      <span className="absolute -right-3 bottom-0 rounded-full border border-gold/35 bg-ink px-3 py-1.5 text-xs font-semibold tracking-widest">404</span>
    </div>
    <p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">{site.name}</p>
    <h1 id="missing-page-heading" className="mt-4 max-w-2xl font-display text-[clamp(2rem,5vw,3.75rem)] leading-tight tracking-tight">A little out of place.</h1>
    <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted sm:text-base">The page you’re looking for may have moved, but beautiful interiors are still just a click away.</p>
    <div className="mt-7 flex w-full max-w-md flex-col justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row">
      <Link href={offerPath} className={purchaseButton}>{offerLabel}<ArrowUpRight size={16} aria-hidden="true"/></Link>
      <Link href="/" className={secondaryButton}><Home size={16} aria-hidden="true"/>Back to home</Link>
    </div>
    <a href={purchaseWhatsApp()} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm text-gold hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"><MessageCircle size={18} aria-hidden="true"/>Need help? Chat with us</a>
  </section>;
}
