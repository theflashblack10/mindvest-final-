import React, { useState } from "react";
import ContentCard from "../components/investimento/ContentCard.jsx";
import SearchBar from "../components/investimento/SearchBar.jsx";

const strategies = [
  { title: "Carteira Balanceada 2025", summary: "Como combinar segurança, rentabilidade e diversificação.", content: [{ subtitle: "Perfil Conservador", text: "Detalhes..." }], category: "Carteira" },
  { title: "Economia Brasileira 2025", summary: "Cenário macro e impacto nos investimentos.", content: [{ subtitle: "Ajuste Fiscal", text: "Detalhes..." }], category: "Economia" }
];

export default function Estrategias(){
  const [q,setQ]=useState('');
  const filtered = strategies.filter(s => s.title.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q));
  return (<div className="px-4 py-6 space-y-6"><h2 className="text-2xl font-bold">Estratégias</h2><SearchBar onSearch={setQ} /><div className="space-y-4">{filtered.map((it,i)=><ContentCard key={i} {...it} />)}</div></div>);
}
