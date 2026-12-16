"use client";

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigation, site } from '@/lib/site';
import { offerPath,offerLabel } from '@/lib/purchase';
import PhoneMenu from './phone-menu';
import PhoneLinks from '@/components/shared/phone-links';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape') { setOpen(false); menuTrigger.current?.focus(); }
    }
    function outside(e: PointerEvent) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) setOpen(false);
    }
    const desktop = window.matchMedia('(min-width: 1024px)');
    function resize() { if (desktop.matches) setOpen(false); }
    window.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    desktop.addEventListener('change', resize);
    return () => { window.removeEventListener('keydown', close); document.removeEventListener('pointerdown', outside); desktop.removeEventListener('change', resize); };
  }, [open]);

  const active = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
  return <header ref={header} className="sticky top-0 z-40 border-b border-white/10 bg-ink/98 text-ivory">
    <div className="mx-auto flex h-[76px] max-w-[1536px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:h-[92px] lg:px-10">
      <Link href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)} className="min-w-0 shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
        <Image src="/images/logo-corrected.webp" alt={site.name} width={960} height={226} className="h-auto w-[clamp(132px,44vw,175px)] brightness-0 invert sm:w-[230px] lg:w-[210px] xl:w-[242px]" priority/>
      </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">{navigation.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href) ? 'page' : undefined} className={`whitespace-nowrap rounded-sm py-3 text-[13px] font-medium transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${active(item.href) ? 'text-gold' : 'text-ivory'}`}>{item.label}</Link>)}</nav>
      <div className="flex shrink-0 items-center gap-1 sm:gap-3">
        <PhoneMenu onOpen={() => setOpen(false)}/>
        <Link href={offerPath} className="hidden min-h-11 items-center gap-2 whitespace-nowrap border border-gold/70 px-4 py-2.5 text-xs font-semibold text-gold transition hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold xl:inline-flex">{offerLabel} <ArrowUpRight size={15} aria-hidden="true"/></Link>
        <button ref={menuTrigger} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close menu' : 'Open menu'} className="flex size-11 items-center justify-center rounded-sm hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold lg:hidden">{open ? <X size={24} aria-hidden="true"/> : <Menu size={24} aria-hidden="true"/>}</button>
      </div>
    </div>
    <nav id="mobile-navigation" hidden={!open} aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-t border-white/10 bg-ink px-5 pb-6 shadow-xl lg:hidden">
      {navigation.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active(item.href) ? 'page' : undefined} className={`flex items-center justify-between border-b border-white/10 py-4 text-sm focus-visible:outline-2 focus-visible:outline-gold ${active(item.href) ? 'text-gold' : 'text-ivory'}`}>{item.label}<ArrowUpRight size={16} aria-hidden="true"/></Link>)}
      <div className="mt-5"><p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold">Showroom enquiries</p><PhoneLinks/></div>
      <Link href={offerPath} onClick={()=>setOpen(false)} className="mt-4 block bg-gold p-3 text-center text-sm font-bold text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">{offerLabel}</Link>
    </nav>
  </header>;
}
