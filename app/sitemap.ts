import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { collections } from '@/lib/catalogue';
export default function sitemap(): MetadataRoute.Sitemap { return ['', '/about','/collections','/shop','/contact','/privacy', ...collections.map(c=>`/collections/${c.slug}`)].map(path=>({url:`${site.url}${path||'/'}`})); }
