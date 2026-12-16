import type { ReactNode } from 'react';
export const metadata={title:'Management',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default function AdminLayout({children}:{children:ReactNode}){return <div className="min-h-screen bg-[#f5f3ef] text-[#211e1a]">{children}</div>}
