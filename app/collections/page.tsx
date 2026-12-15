import type { Metadata } from 'next';
import Collections from './Collections';
export const metadata: Metadata = { title: 'Collections', alternates: { canonical: '/collections' } };
export default function Page() { return <Collections/>; }
