import 'server-only';

export const adminPageSize=10;
export const recordStatuses={
 products:['published','draft'],
 enquiries:['new','qualified','quoted','won','lost'],
 quotes:['quotation','ordered'],
 orders:['pending','paid','fulfilled','cancelled'],
 customers:['prospect','customer','returning customer'],
} as const;
export type RecordSection=keyof typeof recordStatuses;
export type RecordOptions={section:RecordSection;query:string;status:string;page:number;edit?:string};
export type RecordQuery={q?:string|string[];status?:string|string[];page?:string|string[];edit?:string|string[]};
const one=(v:string|string[]|undefined)=>typeof v==='string'?v:'';
export function parseRecordOptions(section:RecordSection,input:RecordQuery={}):RecordOptions {
 const status=one(input.status).toLowerCase();
 const rawPage=one(input.page);
 const page=/^[1-9]\d{0,5}$/.test(rawPage)?Number(rawPage):1;
 const edit=section==='products'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(one(input.edit))&&one(input.edit).length<=80?one(input.edit):undefined;
 return {section,query:one(input.q).trim().slice(0,100),status:(recordStatuses[section] as readonly string[]).includes(status)?status:'',page,edit};
}
export function adminRecordHref(options:RecordOptions,change:Partial<Pick<RecordOptions,'status'|'page'|'edit'>>={}){
 const o={...options,...change};
 const p=new URLSearchParams({section:o.section});
 if(o.query)p.set('q',o.query);
 if(o.status)p.set('status',o.status);
 if(o.page>1)p.set('page',String(o.page));
 if(o.edit)p.set('edit',o.edit);
 return '/admin?'+p;
}
export function recordParams(options:RecordOptions){
 // Escape literal LIKE control characters using a non-backslash escape.
 const pattern=options.query?'%'+options.query.replace(/[!%_]/g,c=>'!'+c)+'%':'';
 return [pattern,options.status,adminPageSize,(options.page-1)*adminPageSize];
}
const pageQuery=(source:string)=>`SELECT r.*,count(*) OVER() AS total_count FROM (${source}) r
 WHERE ($1::text='' OR r.search_text ILIKE $1 ESCAPE '!') AND ($2::text='' OR r.record_status=$2)
 ORDER BY r.created_at DESC,r.id DESC LIMIT $3::integer OFFSET $4::integer`;
export const adminRecordQueries={
 products:pageQuery(`SELECT id,name,category,price_kobo,published,featured,created_at,
  CASE WHEN published THEN 'published' ELSE 'draft' END AS record_status,
  concat_ws(' ',id,name,category,price_kobo/100.0,CASE WHEN published THEN 'published' ELSE 'draft' END) AS search_text
  FROM products`),
 enquiries:pageQuery(`SELECT e.id,e.message,e.product_id,e.marketing_requested,e.status,e.source,e.campaign,e.next_followup,e.created_at,c.name,c.phone,e.contact_email,e.receipt_email_status,e.receipt_email_attempts,e.receipt_email_first_attempt_at,e.receipt_email_attempted_at,
  e.status AS record_status,concat_ws(' ',e.id,c.name,c.phone,e.contact_email,e.status,e.source,e.campaign,e.product_id,e.next_followup,e.created_at) AS search_text
  FROM enquiries e JOIN customers c ON c.id=e.customer_id`),
 quotes:pageQuery(`SELECT q.id,q.amount_kobo,q.created_at,c.name,o.id AS order_id,
  CASE WHEN o.id IS NULL THEN 'quotation' ELSE 'ordered' END AS record_status,
  concat_ws(' ',q.id,c.name,c.phone,q.amount_kobo/100.0,q.created_at,CASE WHEN o.id IS NULL THEN 'quotation' ELSE 'ordered' END) AS search_text
  FROM quotations q JOIN enquiries e ON e.id=q.enquiry_id JOIN customers c ON c.id=e.customer_id LEFT JOIN orders o ON o.quotation_id=q.id`),
 orders:pageQuery(`SELECT o.id,o.status,o.payment_reference,o.created_at,q.amount_kobo,q.id AS quote_id,c.name,
  o.status AS record_status,concat_ws(' ',o.id,q.id,c.name,c.phone,o.status,o.payment_reference,q.amount_kobo/100.0,o.created_at) AS search_text
  FROM orders o JOIN quotations q ON q.id=o.quotation_id JOIN enquiries e ON e.id=q.enquiry_id JOIN customers c ON c.id=e.customer_id`),
 customers:pageQuery(`SELECT c.id,c.name,c.phone,c.loyalty_note,c.marketing_consent,c.created_at,latest.contact_email,
  EXISTS(SELECT 1 FROM enquiries m WHERE m.customer_id=c.id AND m.marketing_requested) AS requested,
  s.purchases,s.spend,
  CASE WHEN s.purchases>1 THEN 'returning customer' WHEN s.purchases=1 THEN 'customer' ELSE 'prospect' END AS record_status,
  concat_ws(' ',c.id,c.name,c.phone,latest.contact_email,s.purchases,s.spend/100.0,CASE WHEN c.marketing_consent THEN 'opted in' ELSE 'not opted in' END) AS search_text
  FROM customers c LEFT JOIN LATERAL (SELECT e.contact_email FROM enquiries e WHERE e.customer_id=c.id AND e.contact_email IS NOT NULL ORDER BY e.created_at DESC,e.id DESC LIMIT 1) latest ON true CROSS JOIN LATERAL (
   SELECT count(o.id) FILTER(WHERE o.status IN ('paid','fulfilled')) AS purchases,
   COALESCE(sum(q.amount_kobo) FILTER(WHERE o.status IN ('paid','fulfilled')),0) AS spend
   FROM enquiries e LEFT JOIN quotations q ON q.enquiry_id=e.id LEFT JOIN orders o ON o.quotation_id=q.id WHERE e.customer_id=c.id
  ) s`),
} as const;
export type RecordNavigation={
 section:RecordSection;query:string;status:string;edit?:string;page:number;pages:number;total:number;
 filters:{label:string;value:string;href:string}[];previousHref?:string;nextHref?:string;
};
type DbRow=Record<string,any>;
export async function readAdminRecords(run:(sql:string,params:any[])=>Promise<DbRow[]>,options:RecordOptions){
 let current=options;
 let rows=await run(adminRecordQueries[current.section],recordParams(current));
 // A removed last record or invalid page must not strand the operator.
 if(!rows.length&&current.page>1){current={...current,page:1};rows=await run(adminRecordQueries[current.section],recordParams(current));}
 const total=Number(rows[0]?.total_count??0),pages=Math.max(1,Math.ceil(total/adminPageSize));
 const filters=['',...recordStatuses[current.section]].map(value=>({value,label:value||'All',href:adminRecordHref(current,{status:value,page:1})}));
 const navigation:RecordNavigation={section:current.section,query:current.query,status:current.status,edit:current.edit,page:current.page,pages,total,filters,previousHref:current.page>1?adminRecordHref(current,{page:current.page-1}):undefined,nextHref:current.page<pages?adminRecordHref(current,{page:current.page+1}):undefined};
 return {rows,navigation,options:current};
}
