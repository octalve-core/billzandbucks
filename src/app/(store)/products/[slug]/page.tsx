import { notFound } from 'next/navigation';
import { getProduct,getProducts } from '@/lib/products';
import { pageMetadata,breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';
import Product from '@/features/products/Product';
import { site } from '@/lib/site';
export const revalidate=60;
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){const p=await getProduct((await params).slug);return p?pageMetadata({title:p.name+' in Abuja',description:p.description,path:'/products/'+p.id,image:p.image}):{robots:{index:false,follow:false}}}
export default async function Page({params}:Props){const p=await getProduct((await params).slug);if(!p)notFound();const all=await getProducts();const related=all.filter(x=>x.id!==p.id).sort((a,b)=>Number(b.category===p.category)-Number(a.category===p.category)).slice(0,4);return <><JsonLd data={breadcrumbSchema([{name:'Home',path:'/'},{name:'Shop',path:'/shop'},{name:p.name,path:'/products/'+p.id}])}/><JsonLd data={{'@context':'https://schema.org','@type':'Product',name:p.name,description:p.description,image:[p.image,...(p.gallery??[])].map(x=>new URL(x,site.url).href),sku:p.id,...(p.priceKobo!=null&&p.priceKobo>0?{offers:{'@type':'Offer',url:site.url+'/products/'+p.id,priceCurrency:'NGN',price:(p.priceKobo/100).toFixed(2)}}:{})}}/><Product product={p} related={related}/></>}
