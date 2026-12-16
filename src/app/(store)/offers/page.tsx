import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, MessageCircle, ReceiptText } from 'lucide-react';
import { pageMetadata,breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';
import { promotion,site,mapLink } from '@/lib/site';
import { collections } from '@/lib/catalogue';
import { getProducts } from '@/lib/products';
import ProductGrid from '@/components/shared/product-grid';
import { claimLabel,purchaseHref,purchaseButton,secondaryButton,purchaseWhatsApp } from '@/lib/purchase';

export const revalidate=60;
export const metadata=pageMetadata({title:promotion.enabled?`${promotion.percent}% Off Furniture & Home Interiors in Abuja`:'Shop Home Interiors in Abuja',description:'Shop sofas, beds, dining tables, TV consoles, chandeliers, mirrors, frames and home décor at our Wuse 2 showroom. Request your offer and confirm availability.',path:'/offers'});
export default async function Offers(){
 const products=await getProducts();
 return <><JsonLd data={breadcrumbSchema([{name:'Home',path:'/'},{name:'Offers',path:'/offers'}])}/>
 <section data-offer-landing className="relative isolate overflow-hidden bg-panel">
  <Image src="/images/living.webp" alt="Contemporary living room interior" fill sizes="100vw" preload className="-z-20 object-cover object-center"/>
  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/65"/>
  <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
   <p className="text-xs font-semibold tracking-[.2em] text-gold">{site.name}</p>
   <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight text-white sm:text-7xl">{promotion.enabled?`${promotion.percent}% off all products`:'Beautiful interiors for your home'}</h1>
   <p className="mt-4 max-w-lg text-sm leading-7 text-white/90 sm:text-base">Furniture, lighting, mirrors, art and decorative accents. Find your favourites and confirm your price with our Abuja showroom.</p>
   <div className="mt-6 flex flex-wrap gap-3"><a href="#offer-products" className={purchaseButton}>Shop the offer <ArrowUpRight size={16}/></a><Link href={purchaseHref()} className={secondaryButton}>{claimLabel}</Link></div>
  </div>
 </section>
 <section id="offer-products" className="mx-auto max-w-[1440px] scroll-mt-32 px-5 py-12 sm:px-10 lg:px-16 lg:py-16">
  <h2 className="font-display text-3xl sm:text-4xl">Shop by collection</h2>
  <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">{collections.map(c=><Link key={c.slug} href={'/collections/'+c.slug} className="flex min-h-14 items-center justify-between gap-2 border border-white/15 bg-panel p-3 text-sm hover:border-gold hover:text-gold">{c.name}<ArrowUpRight size={14} className="shrink-0"/></Link>)}</div>
  <h2 className="mt-12 mb-6 font-display text-3xl sm:text-4xl">Explore products</h2>
  <ProductGrid items={products.slice(0,12)}/>
  <div className="mt-8 flex flex-wrap gap-3"><Link href="/shop" className={secondaryButton}>View all products</Link><Link href="/catalog" className={secondaryButton}>Watch product videos</Link></div>
 </section>
 <section className="border-t border-white/10 bg-panel"><div className="mx-auto grid max-w-[1440px] gap-5 px-5 py-10 sm:grid-cols-3 sm:px-10 lg:px-16">{[{Icon:MessageCircle,title:'Choose your pieces',copy:'Request your discounted price and confirm availability.'},{Icon:ReceiptText,title:'Confirm and pay',copy:'Our team confirms your quotation, payment and invoice.'},{Icon:MapPin,title:'Visit or arrange delivery',copy:site.address}].map(({Icon,title,copy})=><div key={title}><Icon className="mb-3 text-gold" size={23}/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{copy}</p></div>)}</div></section>
 <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-10 lg:px-16"><h2 className="font-display text-3xl">Ready to make it yours?</h2><div className="mt-5 flex flex-wrap gap-3"><Link href={purchaseHref()} className={purchaseButton}>{claimLabel}</Link><a href={purchaseWhatsApp()} className={secondaryButton}>Chat on WhatsApp</a><a href={mapLink} className="inline-flex min-h-11 items-center text-sm text-gold underline">Showroom directions</a></div></section></>;
}
