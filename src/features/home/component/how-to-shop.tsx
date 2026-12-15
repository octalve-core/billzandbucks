import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { whatsappLink, promotion } from '@/lib/site';

const steps = [
  { number:'01', title:'Discover your favourites', description:'Browse the collections and select pieces that suit your home.', link:'Browse collections', href:'/collections' },
  { number:'02', title:'Request a quotation', description:'Tell us what you like. Ask about the price, dimensions, availability and delivery options.', link:'Request a quote', href:whatsappLink('Hello Billz & Bucks Interiors, I would like a furniture quotation.') },
  { number:'03', title:'Make it yours', description:'Confirm your selection with our team or visit the showroom to see the furniture in person.', link:'Visit our showroom', href:'/contact' },
] as const;

export default function HowToShop() {
  return <section aria-labelledby="how-to-shop" className="border-y border-white/10 bg-panel"><div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-10 lg:px-16 lg:py-16">
    <p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-gold">From inspiration to your home</p><h2 id="how-to-shop" className="font-display text-3xl tracking-tight sm:text-4xl">Shopping, made personal.</h2>
    <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{promotion.enabled?`Enjoy the current ${promotion.percent}% offer and speak directly with our team before placing your order.`:'Find furniture you love and speak directly with our team before placing your order.'}</p>
    <div className="mt-8 grid gap-6 sm:grid-cols-3">{steps.map(step=><article key={step.number} className="flex flex-col items-start border-t border-gold/40 pt-5"><span className="font-display text-3xl text-gold">{step.number}</span><h3 className="mt-3 text-lg font-medium text-ivory">{step.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-muted">{step.description}</p><Link href={step.href} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold hover:underline focus-visible:outline-2 focus-visible:outline-gold">{step.link}<ArrowUpRight size={15} aria-hidden="true"/></Link></article>)}</div>
  </div></section>;
}
