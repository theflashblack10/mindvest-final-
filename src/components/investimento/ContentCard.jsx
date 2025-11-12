import React, { useState } from "react";
export default function ContentCard({ title, summary, content, category }) {
  const [open,setOpen]=useState(false);
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border">
      <div onClick={()=>setOpen(!open)} className="cursor-pointer">
        <div className="flex justify-between items-start">
          <div><h3 className="font-bold">{title}</h3><p className="text-sm text-gray-600">{summary}</p></div>
        </div>
      </div>
      {open && content && (<div className="pt-3">{content.map((c,i)=>(<div key={i}><h4 className="font-semibold">{c.subtitle}</h4><p className="text-sm whitespace-pre-line">{c.text}</p></div>))}</div>)}
    </div>
  );
}
