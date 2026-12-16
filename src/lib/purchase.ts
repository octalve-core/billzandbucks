import { promotion,site,whatsappLink } from './site';

export const offerPath = '/offers';
export const offerLabel = promotion.enabled ? `Shop ${promotion.percent}% off` : 'Shop interiors';
export const claimLabel = promotion.enabled ? `Claim ${promotion.percent}% off` : 'Request to buy';
export const purchaseButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-gold px-5 py-3 text-center text-sm font-semibold text-ink hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';
export const secondaryButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-center text-sm font-medium text-ivory hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold';
export function purchaseHref(selection: {product?:string;category?:string;reel?:string} = {}) {
 const q=new URLSearchParams();
 for(const [key,value] of Object.entries(selection)) if(value)q.set(key,value);
 return '/enquire'+(q.size?'?'+q.toString():'');
}
export function purchaseMessage(selection?:string) {
 return `Hello ${site.name}, I would like to ${promotion.enabled?`claim the ${promotion.percent}% offer`:'buy an interior product'}${selection?' for '+selection:''}. Please confirm the final price, availability and delivery options.`;
}
export const purchaseWhatsApp=(selection?:string)=>whatsappLink(purchaseMessage(selection));
