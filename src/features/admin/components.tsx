import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';
export const input='w-full rounded-lg border border-white/10 bg-[#191815] p-3 text-sm text-[#eeeae4] placeholder:text-[#9b958c] focus-visible:outline-2 focus-visible:outline-gold';
export const button='inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-ink hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';
export function Panel({title,children}:{title:string;children:ReactNode}){return <section className="min-w-0 rounded-xl border border-white/10 bg-[#201e1b] p-4 sm:p-6"><h2 className="mb-4 text-base font-semibold">{title}</h2>{children}</section>}
export function Field({label,children}:{label:string;children:ReactNode}){return <label className="grid gap-1.5 text-sm font-medium">{label}{children}</label>}
export function Empty(){return <div className="flex flex-col items-center gap-2 py-10 text-sm text-[#aaa49a]"><Inbox size={26} strokeWidth={1.4}/>No records yet.</div>}
