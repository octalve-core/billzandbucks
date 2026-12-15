import type { Metadata } from 'next';
import About from './About';
export const metadata: Metadata = { title: 'About us', alternates: { canonical: '/about' } };
export default function Page() { return <About/>; }
