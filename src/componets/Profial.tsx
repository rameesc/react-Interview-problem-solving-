
import type { UserDataProsp } from './Intersing'

export const Profial = ({data,setUserData}:UserDataProsp) => {
  return (
    <div>
        <div>
            <label className='font-bold' htmlFor="">name</label>
            <p>{data.name}</p>
        </div>
        <div>
            <label  className='font-bold' htmlFor="">age</label>
            <p>{data.age}</p>
        </div>
        <div>
            <label  className='font-bold' htmlFor="">email</label>
            <p>{data.email}</p>
        </div>
        <div>
            <label className='font-bold' htmlFor="">intersting</label>
            <div className='flex gap-2 mt-2'>
                {data.intersting.map((item,index)=>(
                    <span className='bg-lime-100 p-1 rounded-3xl text-sm' key={index}>{item}</span>
                ))}
            </div>
        </div>
    </div>
  )
}
