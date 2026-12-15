import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { products } from '@/lib/catalogue';
import ProductGrid from '@/components/shared/product-grid';
export default function Products() { return <section id="featured-furniture" className="scroll-mt-28 mx-auto max-w-[1440px] px-5 py-14 sm:px-10 lg:px-16 lg:py-20"><div className="mb-8 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-3 text-xs font-semibold tracking-[.2em] text-gold">DISCOVER YOUR NEXT FAVOURITE</p><h2 className="font-display text-4xl tracking-tight sm:text-5xl">Featured furniture</h2></div><Link href="/shop" className="inline-flex items-center gap-2 border-b border-gold pb-1 text-sm text-gold">Explore all furniture <ArrowUpRight size={15}/></Link></div><ProductGrid items={products.slice(0, 4)}/></section>; }
