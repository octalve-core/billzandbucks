import type { ReactNode } from 'react';
export const input='w-full rounded-md border border-black/15 bg-white p-2.5 text-sm text-[#211e1a]';
export const button='rounded-md bg-[#211e1a] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#45413b]';
export function Panel({title,children}:{title:string;children:ReactNode}){return <section className="rounded-lg border border-black/10 bg-white p-5"><h2 className="mb-4 text-lg font-semibold">{title}</h2>{children}</section>}
export function Field({label,children}:{label:string;children:ReactNode}){return <label className="grid gap-1.5 text-sm font-medium">{label}{children}</label>}
export function Empty(){return <p className="text-sm text-neutral-500">No records yet.</p>}
