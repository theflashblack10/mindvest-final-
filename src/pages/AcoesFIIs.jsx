import React from "react";
import ContentCard from "../components/investimento/ContentCard.jsx";
export default function AcoesFIIs(){ const items=[{title:'Itaú', summary:'Banco grande', content:[{subtitle:'Razão', text:'...'}], category:'Ações'}]; return (<div className='px-4 py-6'><h2 className='text-2xl font-bold'>Ações & FIIs</h2>{items.map((it,i)=><ContentCard key={i} {...it} />)}</div>) }
