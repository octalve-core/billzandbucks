import { requireAdmin } from '@/lib/auth';
import Products from '@/features/admin/products';
import Reports from '@/features/admin/reports';
import Media from '@/features/admin/media';
import Shell,{sections,type Section} from '@/features/admin/shell';
import { Enquiries,Quotes,Orders,Customers } from '@/features/admin/sales';
import { parseRecordOptions, type RecordQuery } from '@/lib/admin-records';
export default async function Page({searchParams}:{searchParams:Promise<RecordQuery & {section?:string;ok?:string;error?:string}>}){
 await requireAdmin();const q=await searchParams;const section:Section=sections.find(x=>x.id===q.section)?.id??'overview';
 return <Shell key={section} section={section}>{q.ok&&<p role="status" className="mb-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">Saved successfully.</p>}{q.error&&<p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">Unable to complete the action. Check the inputs, image references or storage configuration.</p>}{section==='products'?<Products {...parseRecordOptions("products",q)}/>:section==='media'?<Media/>:section==='enquiries'?<Enquiries {...parseRecordOptions("enquiries",q)}/>:section==='quotes'?<Quotes {...parseRecordOptions("quotes",q)}/>:section==='orders'?<Orders {...parseRecordOptions("orders",q)}/>:section==='customers'?<Customers {...parseRecordOptions("customers",q)}/>:<Reports/>}</Shell>;
}
