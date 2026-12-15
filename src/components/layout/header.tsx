"use client";
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { navigation, site, whatsappLink } from '@/lib/site';
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!open) return; const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, [open]);
  const active = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
  return <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/98 text-ivory">
    <div className="mx-auto flex h-[76px] max-w-[1536px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[92px] lg:px-12">
      <Link href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)} className="shrink-0"><Image src="/images/logo.webp" alt={site.name} width={1425} height={338} className="h-auto w-[175px] brightness-0 invert sm:w-[230px] lg:w-[242px]" priority/></Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">{navigation.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href) ? 'page' : undefined} className={`whitespace-nowrap py-3 text-[13px] font-medium transition-colors hover:text-gold ${active(item.href) ? 'text-gold' : 'text-ivory'}`}>{item.label}</Link>)}</nav>
      <div className="flex items-center gap-3"><a href={whatsappLink()} className="hidden items-center gap-2 border border-gold/70 px-4 py-3 text-xs font-semibold text-gold transition hover:bg-gold hover:text-ink xl:inline-flex">Enquire now <ArrowUpRight size={15}/></a><a href={`tel:${site.phone.replaceAll(' ', '')}`} aria-label="Call showroom" className="rounded-full p-2 text-gold hover:bg-white/10 lg:hidden"><Phone size={19}/></a><button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close menu' : 'Open menu'} className="rounded-full p-2 hover:bg-white/10 lg:hidden">{open ? <X size={24}/> : <Menu size={24}/>}</button></div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-t border-white/10 bg-ink px-5 pb-6 shadow-xl lg:hidden">{navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active(item.href) ? 'page' : undefined} className={`flex items-center justify-between border-b border-white/10 py-4 text-sm ${active(item.href) ? 'text-gold' : 'text-ivory'}`}>{item.label}<ArrowUpRight size={16}/></Link>)}<a href={whatsappLink()} className="mt-5 block bg-gold p-3 text-center text-sm font-bold text-ink">Chat with us</a></nav>}
  </header>;
}
