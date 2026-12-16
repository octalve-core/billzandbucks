export const revalidate = 60;
import type { Metadata } from 'next';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';
import { notFound } from 'next/navigation';
import { getProducts } from '@/lib/products';
import { collections } from '@/lib/catalogue';
import PageBanner from '@/components/shared/page-banner';
import ProductGrid from '@/components/shared/product-grid';
import Link from 'next/link';
import Cta from '@/features/collections/component/cta';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return collections.map(c => ({slug:c.slug})); }
export const dynamicParams = false;
export async function generateMetadata({params}: Props): Promise<Metadata> { const {slug} = await params; const c = collections.find(x=>x.slug===slug); return c ? pageMetadata({ title: `${c.name} furniture in Abuja`, description: `${c.description} Explore this collection at Billz & Bucks Interiors in Wuse 2, Abuja, Nigeria.`, path: `/collections/${c.slug}`, image: c.image }) : { robots: { index: false, follow: false } }; }
export default async function Page({params}: Props) { const {slug}=await params; const c=collections.find(x=>x.slug===slug); if(!c) notFound(); const products=await getProducts(); return <><JsonLd data={breadcrumbSchema([{name:'Home',path:'/'},{name:'Collections',path:'/collections'},{name:c.name,path:`/collections/${c.slug}`}])}/><PageBanner title={c.name} image={c.image}/><section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-10 lg:px-16 lg:py-20"><Link href="/collections" className="text-sm text-gold hover:underline">← All collections</Link><h2 className="mt-5 font-display text-3xl sm:text-4xl">Explore {c.name.toLowerCase()}</h2><p className="mt-3 mb-9 max-w-xl leading-7 text-muted">{c.description}</p><ProductGrid items={products.filter(p=>p.category===c.slug)}/></section><Cta/></>; }
