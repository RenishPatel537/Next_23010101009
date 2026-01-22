'use client'
import React from 'react'
import {X} from "lucide-react"

interface Modalprops{
    isOpen:boolean;
    onClose:()=> void;
    children:React.ReactNode;
    title:string;
}


function Modal({isOpen,onClose,children,title}:Modalprops) {

    if(!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center'>
      
      <div className='absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity'  onClick={onClose}/>


      <div className='relative bg-white rounded-lg shadow-xl w-full z-10 max-w-lg'>
        <div className='flex items-center justify-between p-6 border-b border-black'>
            <h3 className='text-xl font-semibold text-gray-900'>{title}</h3>
            <button onClick={onClose} className='text-gray-400 hover:text-gray-600 transition-colors'>
            <X size={20}/>
            </button>
        </div>
        <div className='p-6'>
            {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
