import About from '@/features/about/About';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';

export const metadata = pageMetadata({"title":"About our Abuja furniture showroom","description":"Learn about Billz & Bucks Interiors and discover our selection of furniture for refined living in Wuse 2, Abuja, Nigeria.","path":"/about","image":"/images/living.webp"});
export default function Page() {
  return <><JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About us', path: '/about' }])}/><About/></>;
}
