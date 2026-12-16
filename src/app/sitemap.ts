import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { getProducts } from '@/lib/products';
import { collections } from '@/lib/catalogue';

export const revalidate = 60;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products=await getProducts();
  const url = (path: string) => new URL(path, site.url).href;
  const imageUrls = (images: string[]) => [...new Set(images)].map(url);
  return [
    { url: url('/'), images: imageUrls(collections.map(c => c.image)) },
    { url: url('/about') },
    { url: url('/collections'), images: imageUrls(collections.map(c => c.image)) },
    { url: url('/offers') },
    { url: url('/shop'), images: imageUrls(products.map(p => p.image)) },
    { url: url('/catalog') },
    { url: url('/contact') },
    { url: url('/privacy') },
    ...products.map(p=>({url:url(`/products/${p.id}`),images:imageUrls([p.image,...(p.gallery??[])])})),
    ...collections.map(c => ({
      url: url(`/collections/${c.slug}`),
      images: imageUrls([c.image, ...products.filter(p => p.category === c.slug).map(p => p.image)]),
    })),
  ];
}
