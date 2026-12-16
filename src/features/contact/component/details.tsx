import { Phone, MessageCircle, Instagram, Facebook, ArrowUpRight, ChevronRight } from 'lucide-react';
import { site, phoneContacts, telephoneLink, whatsappLink } from '@/lib/site';

const focus='focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';
export default function Details(){
  return <div className="min-w-0">
    <p className="text-xs font-semibold tracking-[.2em] text-gold">LET’S CONNECT</p>
    <h2 id="contact-options-heading" className="mt-3 font-display text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">We’re here to help.</h2>
    <p className="mt-3 max-w-lg text-sm leading-7 text-muted sm:text-base">Speak with our team about your favourite pieces, prices and delivery.</p>
    <div id="call-us" className="mt-6 scroll-mt-32">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold">Call us</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {phoneContacts.map(contact=><a key={contact.number} href={telephoneLink(contact.number)} className={'group flex min-w-0 items-center gap-3 rounded-lg border border-white/10 bg-panel p-3.5 transition-colors hover:border-gold/70 sm:p-4 '+focus}>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold/10 text-gold"><Phone size={17} aria-hidden="true"/></span>
          <span className="min-w-0 flex-1"><span className="block text-[11px] text-muted">{contact.label}</span><span className="mt-1 block whitespace-nowrap text-sm font-medium tabular-nums text-ivory group-hover:text-gold">{contact.display}</span></span>
          <ChevronRight size={15} className="hidden shrink-0 text-gold xl:block" aria-hidden="true"/>
        </a>)}
      </div>
    </div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
      <a href={whatsappLink()} className={'inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold hover:text-white '+focus}><MessageCircle size={19} aria-hidden="true"/>Chat on WhatsApp <ArrowUpRight size={14} aria-hidden="true"/></a>
      <div className="flex items-center gap-2" aria-label="Social media">
        <a href={site.instagram} aria-label="Instagram" className={'grid size-11 place-items-center rounded-full border border-white/15 text-gold hover:border-gold '+focus}><Instagram size={18} aria-hidden="true"/></a>
        <a href={site.facebook} aria-label="Facebook" className={'grid size-11 place-items-center rounded-full border border-white/15 text-gold hover:border-gold '+focus}><Facebook size={18} aria-hidden="true"/></a>
      </div>
    </div>
  </div>;
}
