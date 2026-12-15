import Contact from '@/features/contact/Contact';
import { pageMetadata, breadcrumbSchema, businessSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';

export const metadata = pageMetadata({"title":"Visit our furniture showroom in Wuse 2, Abuja","description":"Find Billz & Bucks Interiors at Drip Mall, No. 73 Aminu Kano Crescent, Wuse 2, Abuja. Call or WhatsApp +234 810 116 8366.","path":"/contact","image":"/images/living.webp"});
export default function Page() {
  return <><JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])}/><JsonLd data={businessSchema}/><Contact/></>;
}
