import clsx from 'clsx'
import React from 'react'

type TabeType={
    title:string,
    active:number,
    activedTabel:boolean
    setActiveTab:(active:number)=>void,
     validatoin:()=>boolean,
     error:{name:string,email:string,age:string,in:string}
}

export const Tabe = ({title,active,activedTabel,setActiveTab,validatoin,error}:TabeType) => {

  const handleMove=()=>{
    if(!validatoin()) return
    setActiveTab(active)
  }
  return (
    <div 
     onClick={handleMove} 
   
     className={clsx('border-1 px-2 rounded-[2px]  cursor-pointer',
      activedTabel?'bg-black text-white':' text-black',
      activedTabel && (error.age || error.email || error.name ||error.in)? 'bg-red-600':' text-black'
     )}>
        <p>{title}</p>
    </div>
  )
}
