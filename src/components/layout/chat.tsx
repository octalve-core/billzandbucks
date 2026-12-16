import { promotion, whatsappLink } from '@/lib/site';
import { purchaseMessage } from '@/lib/purchase';

export default function Chat(){
  return <a data-floating-whatsapp href={whatsappLink(purchaseMessage())} target="_blank" rel="noopener noreferrer" aria-label={promotion.enabled?`Chat on WhatsApp about our ${promotion.percent}% discount`:'Chat with BILLZ & BUCKS INTERIORS on WhatsApp'} className="group fixed right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-[#12804a] text-white shadow-xl ring-2 ring-white/25 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:right-7 sm:bottom-[max(1.75rem,env(safe-area-inset-bottom))] sm:size-16 motion-reduce:transition-none">
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#25d366]/40 motion-safe:animate-ping [animation-iteration-count:3]"/>
    <span aria-hidden="true" className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full border border-white/15 bg-ink px-3 py-2 text-xs font-semibold text-ivory shadow-lg sm:block">{promotion.enabled?`Ask about ${promotion.percent}% off`:'Chat with us'}</span>
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-2.9.8.8-2.9-.2-.4A8 8 0 1 1 12 20Zm4.5-6.1c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.2l-.8 1c-.2.2-.4.2-.7.1a6.5 6.5 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.3-1.7c-.1-.3 0-.5.1-.6l.5-.6.2-.5c.1-.2 0-.4 0-.5L9.1 7c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.6 1.1 2.8c.1.2 2 3.1 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.2-.1-.2-.3-.3-.6-.4Z"/></svg>
    {promotion.enabled&&<span data-chat-offer-badge aria-hidden="true" className="pointer-events-none absolute -top-2 -right-2 flex h-6 items-center gap-1 rounded-full border-2 border-ink bg-[#b91c1c] px-1.5 text-[10px] font-bold leading-none text-white shadow-md"><span className="text-xs tabular-nums">1</span> offer</span>}
  </a>;
}
