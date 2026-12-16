import { site } from '@/lib/site';
import Contact from '@/features/contact/Contact';
import { pageMetadata, breadcrumbSchema, businessSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';

export const metadata = pageMetadata({"title":"Visit our furniture showroom in Wuse 2, Abuja","description":`Find Billz & Bucks Interiors at Drip Mall, Wuse 2, Abuja. Call ${site.phone} or ${site.alternatePhone}.`,"path":"/contact","image":"/images/living.webp"});
export default function Page() {
  return <><JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])}/><JsonLd data={businessSchema}/><Contact/></>;
}
