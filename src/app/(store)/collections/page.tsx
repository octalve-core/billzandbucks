import Collections from '@/features/collections/Collections';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';

export const metadata = pageMetadata({"title":"Furniture collections in Abuja","description":"Explore living room sets, bedroom furniture, dining sets and sideboards at Billz & Bucks Interiors in Abuja, Nigeria.","path":"/collections","image":"/images/bedroom.webp"});
export default function Page() {
  return <><JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Collections', path: '/collections' }])}/><Collections/></>;
}
