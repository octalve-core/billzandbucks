export const revalidate = 60;
import Home from '@/features/home/Home';
import JsonLd from '@/components/seo/json-ld';
import { businessSchema, websiteSchema, homeMetadata } from '@/lib/seo';

export const metadata = homeMetadata;
export default function Page() {
  return <><JsonLd data={businessSchema}/><JsonLd data={websiteSchema}/><Home/></>;
}
