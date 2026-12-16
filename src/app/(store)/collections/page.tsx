import Collections from '@/features/collections/Collections';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';

export const metadata = pageMetadata({"title":"Furniture and interior collections in Abuja","description":"Explore sofas, bed frames, dining sets, TV consoles, lighting, mirrors, décor and interior finishes at BILLZ & BUCKS INTERIORS in Abuja, Nigeria.","path":"/collections","image":"/images/bedroom.webp"});
export default function Page() {
  return <><JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Collections', path: '/collections' }])}/><Collections/></>;
}
