import React from "react";
export default function SocialProofBanner({ count='5.000', text='já descobriram seu perfil MYDIVEST' }){
  return (<div className='flex items-center gap-3 bg-gradient-to-r from-blue-50 to-gray-50 rounded-xl px-4 py-3 shadow-sm border'><div className='w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center'></div><p className='text-sm font-medium'>Mais de <strong className='text-[#0D47A1] font-bold'>+{count} investidores</strong> {text}</p></div>);
}
