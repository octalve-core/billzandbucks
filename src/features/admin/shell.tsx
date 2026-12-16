import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { LayoutDashboard, Package, MessagesSquare, ClipboardList, Receipt, Users, Images, ChartNoAxesCombined, ExternalLink, LogOut, Menu, ChevronDown, ShieldCheck, Ellipsis } from 'lucide-react';
import { logout } from '@/lib/actions/auth';
import { site } from '@/lib/site';

export const sections = [
 {id:'overview',label:'Overview',icon:LayoutDashboard,group:'Workspace'},
 {id:'products',label:'Products',icon:Package,group:'Workspace'},
 {id:'media',label:'Media & storage',icon:Images,group:'Workspace'},
 {id:'enquiries',label:'Enquiries',icon:MessagesSquare,group:'Sales'},
 {id:'quotes',label:'Quotations',icon:ClipboardList,group:'Sales'},
 {id:'orders',label:'Orders & invoices',icon:Receipt,group:'Sales'},
 {id:'customers',label:'Customers',icon:Users,group:'Sales'},
 {id:'reports',label:'Reports',icon:ChartNoAxesCombined,group:'Insights'},
] as const;
export type Section = typeof sections[number]['id'];
function Navigation({section}:{section:Section}){
 return <nav aria-label="Management sections" className="grid gap-5">{['Workspace','Sales','Insights'].map(group=><div key={group}><p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[.17em] text-white/50">{group}</p><div className="grid gap-1">{sections.filter(x=>x.group===group).map(({id,label,icon:Icon})=><Link key={id} href={'/admin?section='+id} aria-current={section===id?'page':undefined} className={'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-gold '+(section===id?'bg-gold text-ink':'text-white/75 hover:bg-white/10 hover:text-white')}><Icon size={18} strokeWidth={1.7} aria-hidden="true"/>{label}</Link>)}</div></div>)}</nav>;
}
export default function Shell({section,children}:{section:Section;children:ReactNode}){
 const title=sections.find(x=>x.id===section)?.label;
 return <div data-admin-shell className="min-h-dvh lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
  <aside data-admin-sidebar className="sticky top-0 hidden h-dvh flex-col overflow-y-auto bg-[#1c1a17] px-4 py-6 text-white lg:flex">
   <Link href="/admin" className="mb-8 block px-3"><Image src="/images/logo-corrected.webp" alt={site.name} width={960} height={226} className="h-auto w-[188px] brightness-0 invert"/><p className="mt-3 text-[11px] tracking-widest text-gold">MANAGEMENT PORTAL</p></Link>
   <Navigation section={section}/>
   <div className="mt-auto border-t border-white/10 pt-5"><Link href="/" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm text-white/75 hover:bg-white/10"><ExternalLink size={17}/>View website</Link><form action={logout}><button type="submit" className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm text-white/75 hover:bg-white/10"><LogOut size={18}/>Log out</button></form></div>
  </aside>
  <div className="min-w-0">
   <header data-admin-topbar className="sticky top-0 z-30 border-b border-white/10 bg-[#1c1a17]">
    <div className="flex min-h-[72px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-9">
     <div className="flex min-w-0 items-center gap-3">
      <details className="group lg:hidden"><summary aria-label="Open management navigation" className="flex size-11 cursor-pointer list-none items-center justify-center rounded-lg border border-white/10 [&::-webkit-details-marker]:hidden"><Menu size={21}/></summary><div className="absolute left-0 top-full max-h-[75dvh] w-[min(300px,100vw)] overflow-y-auto bg-[#211e1a] p-4 text-white shadow-xl"><Navigation section={section}/></div></details>
      <div className="min-w-0"><p className="hidden text-xs text-[#a6a19a] sm:block">Management / {title}</p><h1 className="truncate text-lg font-semibold sm:text-xl">{title}</h1></div>
     </div>
     <div className="flex shrink-0 items-center gap-2 sm:gap-4">
      <Link href="/" target="_blank" rel="noopener noreferrer" aria-label="View website" className="hidden min-h-11 items-center gap-2 text-sm font-medium text-[#b9b3aa] hover:text-white sm:inline-flex"><ExternalLink size={16}/>View website</Link>
      <details className="group relative"><summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg border border-black/10 px-2.5 text-sm font-medium [&::-webkit-details-marker]:hidden"><span className="grid size-7 place-items-center rounded-full bg-[#ede5d8] text-[#735c47]"><ShieldCheck size={16}/></span><span className="hidden sm:inline">Admin</span><ChevronDown size={14}/></summary><div className="absolute right-0 top-full mt-2 w-44 rounded-lg border border-black/10 bg-[#25221e] p-2 shadow-lg"><form action={logout}><button type="submit" className="flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-sm text-red-300 hover:bg-red-950/40"><LogOut size={17}/>Log out</button></form></div></details>
     </div>
    </div>
   </header>
   <main className="mx-auto max-w-[1640px] px-4 pb-28 pt-6 lg:pb-8 sm:px-7 sm:py-8 lg:px-9">{children}</main>
   <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-white/10 bg-[#1c1a17] pb-[env(safe-area-inset-bottom)] lg:hidden">{sections.filter(x=>['overview','products','enquiries','orders'].includes(x.id)).map(({id,label,icon:Icon})=><Link key={id} href={'/admin?section='+id} aria-current={section===id?'page':undefined} className={'flex min-h-16 flex-col items-center justify-center gap-1 text-[10px] '+(section===id?'text-gold':'text-white/60')}><Icon size={20}/>{id==='orders'?'Orders':label}</Link>)}<details className="relative"><summary className="flex min-h-16 cursor-pointer list-none flex-col items-center justify-center gap-1 text-[10px] text-white/70 [&::-webkit-details-marker]:hidden"><Ellipsis size={20}/>More</summary><div className="absolute bottom-full right-2 w-64 rounded-xl border border-white/10 bg-[#25221e] p-3 shadow-xl"><Navigation section={section}/></div></details></nav>
  </div>
 </div>;
}
