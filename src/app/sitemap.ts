import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { collections, products } from '@/lib/catalogue';

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).href;
  const imageUrls = (images: string[]) => [...new Set(images)].map(url);
  return [
    { url: url('/'), images: imageUrls(collections.map(c => c.image)) },
    { url: url('/about') },
    { url: url('/collections'), images: imageUrls(collections.map(c => c.image)) },
    { url: url('/shop'), images: imageUrls(products.map(p => p.image)) },
    { url: url('/contact') },
    { url: url('/privacy') },
    ...collections.map(c => ({
      url: url(`/collections/${c.slug}`),
      images: imageUrls([c.image, ...products.filter(p => p.category === c.slug).map(p => p.image)]),
    })),
  ];
}
