import Link from 'next/link';
export default function NotFound(){return <section className="px-5 py-24 text-center"><p className="text-gold">404</p><h1 className="mt-4 font-display text-4xl">This page could not be found.</h1><Link href="/" className="mt-6 inline-block bg-gold px-6 py-3 text-sm font-bold text-ink">Return home</Link></section>;}
