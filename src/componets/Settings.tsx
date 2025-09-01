import React from 'react'
import type { UserDataProsp } from './Intersing'
import type { UserData } from '../types/type'

export const Settings = ({data,setUserData, error}:UserDataProsp) => {

    const inputHandler=(e:React.ChangeEvent<HTMLInputElement>)=>{

        const {name,value}=e.target

        setUserData((pre:UserData)=>({
            ...pre,
            [name]:value

        }))

    }
  return (
    <div>

        <div className='flex flex-col'>
            <label htmlFor="">Name</label>
            <input onChange={inputHandler} value={data.name} className='border-1 pl-2 w-[300px]' type="text" name='name' />
            {error.name && <p className='text-red-500'>{error.name}</p>}
            

        </div>
        <div className='flex flex-col'>
            <label htmlFor="">Email</label>
            <input onChange={inputHandler} value={data.email} className='border-1 pl-2 w-[300px]' type="email" name='email' />
              {error.email && <p className='text-red-500'>{error.email}</p>}

        </div>
        <div className='flex flex-col'>
            <label htmlFor="">age</label>
            <input onChange={inputHandler} value={data.age} className='border-1 pl-2 w-[300px]' type="number" name='age' />
              {error.age && <p className='text-red-500'>{error.age}</p>}

        </div>
        
    </div>
  )
}
