"use client";

import { useEffect, useRef, useState } from 'react';
import { Phone, ChevronDown, X } from 'lucide-react';
import PhoneLinks from '@/components/shared/phone-links';

export default function PhoneMenu({ onOpen }: { onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) {
      if (e.target instanceof Node && !container.current?.contains(e.target)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') { setOpen(false); trigger.current?.focus(); }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open]);

  return <div ref={container} className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <button ref={trigger} type="button" aria-expanded={open} aria-controls="showroom-phone-options" aria-label="Call showroom, choose a phone number" onClick={() => { if (!open) onOpen?.(); setOpen(!open); }} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-sm text-gold transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold lg:px-2">
      <Phone size={19} strokeWidth={1.8} aria-hidden="true"/><span className="hidden text-xs font-semibold xl:inline">Call us</span><ChevronDown size={13} aria-hidden="true" className="hidden xl:block"/>
    </button>
    <div id="showroom-phone-options" hidden={!open} className="absolute -right-12 top-full sm:right-0 z-50 mt-2 w-[min(280px,calc(100vw-32px))] rounded-sm border border-white/15 bg-panel p-4 text-ivory shadow-xl">
      <div className="mb-2 flex items-center justify-between gap-2"><p className="text-sm font-semibold">Call our showroom</p><button type="button" aria-label="Close phone options" onClick={() => { setOpen(false); trigger.current?.focus(); }} className="flex size-9 items-center justify-center text-muted hover:text-gold focus-visible:outline-2 focus-visible:outline-gold"><X size={17} aria-hidden="true"/></button></div>
      <PhoneLinks/>
    </div>
  </div>;
}
