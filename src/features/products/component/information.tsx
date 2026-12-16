import Link from 'next/link';
import { collections, type Product } from '@/lib/catalogue';
import { promotion, site } from '@/lib/site';
import { claimLabel,purchaseHref,purchaseButton,secondaryButton,purchaseWhatsApp } from '@/lib/purchase';
import { money } from '@/lib/money';
export default function Information({product:p}:{product:Product}) {
 const category=collections.find(c=>c.slug===p.category);
 const message=purchaseWhatsApp(p.name+' ('+p.id+')');
 return <div><Link href={`/collections/${p.category}`} className="text-xs uppercase tracking-widest text-gold">{category?.name}</Link><h1 className="mt-4 font-display text-4xl sm:text-5xl">{p.name}</h1><p className="mt-4 leading-7 text-muted">{p.description}</p><p className="mt-5 text-xl font-medium text-gold">{p.priceKobo!=null?money(p.priceKobo):'Request offer price'}</p>{promotion.enabled&&<p className="mt-2 text-sm text-gold">{promotion.percent}% offer — confirm final price with showroom.</p>}<p className="mt-4 text-xs text-muted">Reference: {p.id} · Confirm availability with showroom</p><Link href={purchaseHref({product:p.id})} className={purchaseButton+' mt-6 w-full'}>{claimLabel}</Link><a href={message} className={secondaryButton+' mt-3 w-full'}>Chat on WhatsApp</a><a href={`https://wa.me/?text=${encodeURIComponent(p.name+' '+site.url+'/products/'+p.id)}`} className="mt-4 inline-block text-sm text-muted underline">Share product on WhatsApp</a><div className="mt-8 border-t border-white/15 pt-5"><h2 className="font-medium">Product information</h2>{Object.entries(p.specifications??{}).map(([k,v])=><p key={k} className="mt-2 text-sm text-muted">{k}: {v}</p>)}<p className="mt-3 text-sm text-muted">Confirm measurements, materials, delivery costs and stock with our team before ordering.</p></div></div>;
}
