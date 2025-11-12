import React from "react";
export default function UpsellModal({ isOpen=false, onClose=()=>{} }){
  if(!isOpen) return null;
  return (
    <div className='fixed inset-0 bg-black/60 flex items-end md:items-center justify-center p-4 z-50' onClick={onClose}>
      <div className='bg-white dark:bg-slate-800 rounded-t-3xl md:rounded-3xl w-full md:max-w-3xl p-6' onClick={(e)=>e.stopPropagation()}>
        <h2 className='text-2xl font-bold'>MINDVEST Premium</h2>
        <p className='text-sm text-gray-600'>Assine e tenha acesso PRO</p>
        <div className='mt-4 grid md:grid-cols-2 gap-4'>
          <button className='p-3 bg-blue-600 text-white rounded' onClick={()=>{localStorage.setItem('proMember','true'); localStorage.setItem('plan','monthly'); localStorage.setItem('purchaseDate', new Date().toISOString()); window.location.reload();}}>Assinar R$9,90/mês</button>
          <button className='p-3 bg-emerald-600 text-white rounded' onClick={()=>{localStorage.setItem('proMember','true'); localStorage.setItem('plan','annual'); localStorage.setItem('purchaseDate', new Date().toISOString()); window.location.reload();}}>Assinar R$59,90/ano</button>
        </div>
        <button className='mt-4 text-gray-500' onClick={onClose}>Continuar grátis</button>
      </div>
    </div>
  );
}
