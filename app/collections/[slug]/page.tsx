import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { collections, products } from '@/lib/catalogue';
import PageBanner from '@/app/_shared/page-banner';
import ProductGrid from '@/app/_shared/product-grid';
import Link from 'next/link';
import Cta from '../component/cta';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return collections.map(c => ({slug:c.slug})); }
export const dynamicParams = false;
export async function generateMetadata({params}: Props): Promise<Metadata> { const {slug} = await params; const c = collections.find(x=>x.slug===slug); return c ? {title:c.name, description:c.description, alternates:{canonical:`/collections/${c.slug}`}} : {}; }
export default async function Page({params}: Props) { const {slug}=await params; const c=collections.find(x=>x.slug===slug); if(!c) notFound(); return <><PageBanner title={c.name} image={c.image}/><section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-10 lg:px-16 lg:py-20"><Link href="/collections" className="text-sm text-gold hover:underline">← All collections</Link><h2 className="mt-5 font-display text-3xl sm:text-4xl">Explore {c.name.toLowerCase()}</h2><p className="mt-3 mb-9 max-w-xl leading-7 text-muted">{c.description}</p><ProductGrid items={products.filter(p=>p.category===c.slug)}/></section><Cta/></>; }
