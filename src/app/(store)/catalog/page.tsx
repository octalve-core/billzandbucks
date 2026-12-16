import Catalog from '@/features/catalog/Catalog';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata,breadcrumbSchema } from '@/lib/seo';
export const metadata=pageMetadata({title:'Home interiors video catalogue in Abuja, Nigeria',description:'Watch interior product showcase videos from BILLZ & BUCKS INTERIORS in Wuse 2, Abuja. Discover more products and ask our showroom team about prices and availability.',path:'/catalog'});
export default function Page(){return <><JsonLd data={breadcrumbSchema([{name:'Home',path:'/'},{name:'Video catalogue',path:'/catalog'}])}/><Catalog/></>}
