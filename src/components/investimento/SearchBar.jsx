import React, { useState } from "react";
export default function SearchBar({ onSearch, placeholder='Buscar...' }){
  const [q,setQ]=useState('');
  return (<div className='relative'><input value={q} onChange={(e)=>{setQ(e.target.value); onSearch(e.target.value);}} placeholder={placeholder} className='pl-10 pr-10 h-12 rounded-xl w-full bg-white dark:bg-slate-800'/></div>);
}
