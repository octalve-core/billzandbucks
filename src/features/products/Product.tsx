import Gallery from './component/gallery';
import Information from './component/information';
import ProductGrid from '@/components/shared/product-grid';
import type { Product as Item } from '@/lib/catalogue';
import Link from 'next/link';
export default function Product({product,related}:{product:Item;related:Item[]}) {
 return <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-10 lg:px-16"><Link href="/shop" className="text-sm text-gold">← All furniture</Link><div className="mt-6 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12"><Gallery images={[...new Set([product.image,...(product.gallery??[])])]} alt={product.alt}/><Information product={product}/></div>{related.length>0&&<div className="mt-16"><h2 className="mb-6 font-display text-3xl">Explore more furniture</h2><ProductGrid items={related}/></div>}</section>;
}
