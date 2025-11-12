import React from "react";
export default function PremiumBadge({ variant='lock' }){ return <span className='px-2 py-1 rounded bg-yellow-400 text-white text-xs font-bold'>{variant==='crown'?'PRO':'Premium'}</span>; }
