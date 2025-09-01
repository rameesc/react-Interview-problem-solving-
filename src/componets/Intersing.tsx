
import type { UserData } from '../types/type'

export type UserDataProsp={
     data:UserData
     setUserData:(data:any)=>void,
      error:{name:string,email:string,age:string,in:string}
}
export const Intersing = ({data,setUserData,error}:UserDataProsp) => {

    const intersting=['code','movies','skate','music']

    console.log(data.intersting.length,'ll')


    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
       const {name}=e.target;
     

       const isHas=data.intersting.includes(name)

       
    
        setUserData((pre:UserData)=>(
            {
                
                ...pre,
                intersting:isHas ? data.intersting.filter((item)=>item!==name):[...pre.intersting,name]
            }))

    }
    
  return (
    <div>
        <div>
            {intersting.map((item,index)=>(
                <div key={index} className='flex gap-2'>
                    <label htmlFor="">{item}</label>
                    <input 
                     type="checkbox" 
                     name={item} 
                     id="" 
                     onChange={handleChange}
                     checked={data.intersting.includes(item)}
                       />
                       {error.in && <p className='text-red-600'>{error.in}</p>}
                </div>
            ))}
        </div>
    </div>
  )
}
