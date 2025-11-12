import React from "react";
import ContentCard from "../components/investimento/ContentCard.jsx";
export default function GlobalCripto(){ const items=[{title:'Bitcoin', summary:'Reserva de valor', content:[{subtitle:'BTC', text:'...'}], category:'Cripto'}]; return (<div className='px-4 py-6'><h2 className='text-2xl font-bold'>Global & Cripto</h2>{items.map((it,i)=><ContentCard key={i} {...it} />)}</div>) }
