'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Search, FileText, ChevronLeft, ChevronRight, X } from 'lucide-react';

type RecordRow = { id:string; title:string; reference:string; status:string; cells:string[]; action?:ReactNode; detail?:ReactNode };
const pageSize=10;
const control='inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-medium text-[#eeeae4] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold disabled:opacity-35';
function Status({value}:{value:string}){
 const v=value.toLowerCase();
 const tone=['paid','fulfilled','published','won','ordered','customer','returning customer'].includes(v)?'bg-emerald-400/10 text-emerald-300': ['lost','cancelled'].includes(v)?'bg-red-400/10 text-red-300': ['pending','new','qualified','quoted','quotation'].includes(v)?'bg-gold/10 text-gold':'bg-white/5 text-[#c4bfb6]';
 return <span className={'inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium capitalize '+tone}>{value}</span>;
}
export default function RecordTable({columns,rows,recordLabel='Record',limitLabel}:{columns:string[];rows:RecordRow[];recordLabel?:string;limitLabel?:string}){
 const [query,setQuery]=useState(''),[status,setStatus]=useState('All'),[page,setPage]=useState(0),[selected,setSelected]=useState<string|null>(null);
 const detailHeading=useRef<HTMLHeadingElement>(null);
 const statuses=['All',...Array.from(new Set(rows.map(r=>r.status)))];
 const filtered=rows.filter(r=>(status==='All'||r.status===status)&&[r.title,r.reference,r.status,...r.cells].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 const pages=Math.max(1,Math.ceil(filtered.length/pageSize)),current=Math.min(page,pages-1),visible=filtered.slice(current*pageSize,current*pageSize+pageSize);
 const active=visible.find(r=>r.id===selected&&r.detail);
 useEffect(()=>{if(active){detailHeading.current?.focus({preventScroll:true});detailHeading.current?.scrollIntoView({block:'nearest',behavior:'instant'});}},[active?.id]);
 const showActions=rows.some(r=>r.action||r.detail);
 const renderActions=(r:RecordRow)=><div className="flex flex-wrap items-center gap-2">{r.action}{r.detail&&<button type="button" aria-expanded={selected===r.id} aria-controls="record-detail" onClick={()=>setSelected(selected===r.id?null:r.id)} className={control}>{selected===r.id?'Close':'Manage'}</button>}</div>;
 return <div data-admin-record-table className="grid gap-4">
  <div className="flex flex-wrap items-center gap-2">{statuses.map(s=><button key={s} type="button" onClick={()=>{setStatus(s);setPage(0);setSelected(null)}} aria-pressed={s===status} className={'min-h-9 rounded-full px-3 py-1.5 text-xs font-medium capitalize focus-visible:outline-2 focus-visible:outline-gold '+(s===status?'bg-gold text-ink':'bg-white/5 text-[#c4bfb6] hover:bg-white/10')}>{s}</button>)}</div>
  <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/10 py-3">
   <div><p aria-live="polite" className="text-sm text-[#b9b3aa]">{filtered.length} {filtered.length===1?'record':'records'}</p>{limitLabel&&<p className="mt-1 text-xs text-[#aaa49a]">{limitLabel}</p>}</div>
   <label className="flex w-full max-w-xs items-center gap-2 rounded-lg border border-white/10 bg-[#191815] px-3 py-2 focus-within:border-gold"><Search size={16} aria-hidden="true"/><input aria-label="Search records" placeholder="Search" value={query} onChange={e=>{setQuery(e.target.value);setPage(0);setSelected(null)}} className="min-w-0 flex-1 bg-transparent text-sm outline-none"/></label>
  </div>
  {active&&<section id="record-detail" aria-labelledby="record-detail-title" className="rounded-xl border border-gold/30 bg-[#25221e] p-4 sm:p-5"><div className="mb-4 flex items-start justify-between gap-3"><div><h3 ref={detailHeading} tabIndex={-1} id="record-detail-title" className="text-base font-semibold outline-none">{active.title}</h3><p className="mt-1 break-all text-xs text-[#aaa49a]">{active.reference}</p></div><button type="button" aria-label="Close record details" onClick={()=>setSelected(null)} className={control}><X size={16} aria-hidden="true"/></button></div>{active.detail}</section>}
  {!visible.length?<p className="py-10 text-center text-sm text-[#aaa49a]">No records found.</p>:<>
   <div className="hidden overflow-x-auto md:block"><table className="w-full border-separate border-spacing-y-2 text-left text-xs"><thead><tr className="bg-white/5 text-[#b9b3aa]"><th scope="col" className="p-3 font-medium">{recordLabel}</th>{columns.map(c=><th scope="col" key={c} className="p-3 font-medium">{c}</th>)}<th scope="col" className="p-3 font-medium">Status</th>{showActions&&<th scope="col" className="p-3 font-medium">Actions</th>}</tr></thead><tbody>{visible.map(r=><tr key={r.id} className={selected===r.id?'bg-gold/10':'bg-white/[.035]'}><th scope="row" className="rounded-l-lg p-3 text-left font-normal"><div className="flex items-center gap-2"><FileText size={18} className="shrink-0 text-gold" aria-hidden="true"/><div><p className="font-medium">{r.title}</p><p className="mt-1 break-words text-[#aaa49a]">{r.reference}</p></div></div></th>{r.cells.map((v,i)=><td key={i} className="p-3">{v}</td>)}<td className="p-3"><Status value={r.status}/></td>{showActions&&<td className="rounded-r-lg p-3">{renderActions(r)}</td>}</tr>)}</tbody></table></div>
   <div className="grid gap-2 md:hidden">{visible.map(r=><article key={r.id} className={'rounded-xl p-4 '+(selected===r.id?'bg-gold/10':'bg-white/[.045]')}><div className="flex items-start gap-3"><FileText size={22} className="mt-1 shrink-0 text-gold" aria-hidden="true"/><div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold">{r.title}</p><p className="mt-1 break-all text-xs text-[#aaa49a]">{r.reference}</p></div><Status value={r.status}/></div><dl className="mt-3 grid grid-cols-2 gap-3 text-xs">{r.cells.map((v,i)=><div key={i}><dt className="text-[#aaa49a]">{columns[i]}</dt><dd className="mt-1 break-words">{v}</dd></div>)}</dl>{(r.action||r.detail)&&<div className="mt-3 border-t border-white/10 pt-3">{renderActions(r)}</div>}</article>)}</div>
  </>}
  <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs"><button type="button" disabled={current===0} onClick={()=>{setPage(current-1);setSelected(null)}} className={control}><ChevronLeft size={14}/> Previous</button><span>Page {current+1} of {pages}</span><button type="button" disabled={current+1>=pages} onClick={()=>{setPage(current+1);setSelected(null)}} className={control}>Next <ChevronRight size={14}/></button></div>
 </div>;
}
