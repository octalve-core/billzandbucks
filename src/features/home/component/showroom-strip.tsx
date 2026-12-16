import Link from 'next/link';
import { Armchair, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { whatsappLink } from '@/lib/site';

const items = [
  { Icon: Armchair, title: 'Find your style', copy: 'Explore interiors by collection', href: '/collections' },
  { Icon: MapPin, title: 'Visit our Abuja showroom', copy: 'See the pieces in person', href: '/contact' },
  { Icon: MessageCircle, title: 'Speak with our team', copy: 'Ask about prices and availability', href: whatsappLink() },
] as const;

export default function ShowroomStrip() {
  return <section aria-label="Ways to shop" className="border-b border-white/10 bg-ink"><div className="mx-auto grid max-w-[1440px] divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-10 lg:px-16">
    {items.map(({Icon,title,copy,href})=><Link key={title} href={href} className="group flex min-w-0 items-center gap-3 py-4 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-gold sm:px-4 sm:py-6 lg:px-6"><Icon size={23} strokeWidth={1.5} className="shrink-0 text-gold" aria-hidden="true"/><div className="min-w-0 flex-1"><p className="text-sm font-medium text-ivory group-hover:text-gold">{title}</p><p className="mt-1 text-xs leading-5 text-muted">{copy}</p></div><ArrowUpRight size={15} className="shrink-0 text-gold" aria-hidden="true"/></Link>)}
  </div></section>;
}
