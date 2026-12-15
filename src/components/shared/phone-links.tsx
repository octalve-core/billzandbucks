import { Phone } from 'lucide-react';
import { phoneContacts, telephoneLink } from '@/lib/site';

export default function PhoneLinks({ className = '', showLabels = true }: { className?: string; showLabels?: boolean }) {
  return <div className={`flex flex-col gap-2 ${className}`}>
    {phoneContacts.map(contact => <a key={contact.number} href={telephoneLink(contact.number)} className="group flex min-h-11 items-center gap-3 rounded-sm py-1 text-sm text-muted transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
      <Phone size={17} strokeWidth={1.7} aria-hidden="true" className="shrink-0 text-gold"/>
      <span className="flex flex-col gap-0.5">{showLabels && <span className="text-xs text-muted">{contact.label}</span>}<span className="font-medium tabular-nums text-ivory group-hover:text-gold">{contact.display}</span></span>
    </a>)}
  </div>;
}
