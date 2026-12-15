import type { Metadata } from 'next';
import Shop from './Shop';
export const metadata: Metadata = { title: 'Shop furniture', alternates: { canonical: '/shop' } };
export default function Page() { return <Shop/>; }
