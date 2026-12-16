export const revalidate = 60;
import Shop from '@/features/shop/Shop';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';

export const metadata = pageMetadata({"title":"Shop furniture and interiors in Abuja, Nigeria","description":"Browse sofas, beds, dining tables, TV consoles, chandeliers, mirrors, home décor and interior essentials. Enquire about prices and availability at our Wuse 2, Abuja showroom.","path":"/shop","image":"/images/dining-light.webp"});
export default function Page() {
  return <><JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Shop', path: '/shop' }])}/><Shop/></>;
}
