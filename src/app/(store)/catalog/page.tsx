import Catalog from '@/features/catalog/Catalog';
import JsonLd from '@/components/seo/json-ld';
import { pageMetadata,breadcrumbSchema } from '@/lib/seo';
export const metadata=pageMetadata({title:'Furniture video catalogue in Abuja, Nigeria',description:'Watch furniture showcase videos from Billz & Bucks Interiors in Wuse 2, Abuja. Discover more furniture and ask our showroom team about prices and availability.',path:'/catalog'});
export default function Page(){return <><JsonLd data={breadcrumbSchema([{name:'Home',path:'/'},{name:'Video catalogue',path:'/catalog'}])}/><Catalog/></>}
