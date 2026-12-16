"use client";
export default function PrintButton(){return <button type="button" onClick={()=>window.print()} className="rounded bg-[#211e1a] px-4 py-2 text-sm text-white print:hidden">Print / save PDF</button>}
