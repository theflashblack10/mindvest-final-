import React from "react";
export default function PremiumCard({ title, description, preview, onUnlock }){
  return (
    <div className='rounded-2xl p-6 bg-white dark:bg-slate-800 border'>
      <h3 className='font-bold'>{title}</h3>
      <p className='text-sm text-gray-600'>{description}</p>
      <div className='mt-4'><button className='bg-blue-600 text-white p-3 rounded' onClick={onUnlock}>Desbloquear</button></div>
    </div>
  );
}
