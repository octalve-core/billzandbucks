import type { ReactNode } from 'react';
export const metadata={title:'Management',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default function AdminLayout({children}:{children:ReactNode}){return <div className="min-h-screen bg-[#141311] text-[#eeeae4] [color-scheme:dark]">{children}</div>}
