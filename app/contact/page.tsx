import type { Metadata } from 'next';
import Contact from './Contact';
export const metadata: Metadata = { title: 'Contact & showroom', alternates: { canonical: '/contact' } };
export default function Page() { return <Contact/>; }
