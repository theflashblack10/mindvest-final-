import React from "react";
export default function StatCard({ label, value }){ return (<div className='p-4 rounded bg-white dark:bg-slate-800 shadow-sm'><p className='text-sm text-gray-500'>{label}</p><p className='font-bold'>{value}</p></div>); }
