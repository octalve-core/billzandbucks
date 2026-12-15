import { whatsappLink } from '@/lib/site';
export default function Cta() { return <section className="bg-panel px-5 py-12 text-center"><h2 className="font-display text-3xl">Need help choosing a collection?</h2><a href={whatsappLink()} className="mt-5 inline-block bg-gold px-6 py-3 text-sm font-bold text-ink">Speak with our team</a></section>; }
