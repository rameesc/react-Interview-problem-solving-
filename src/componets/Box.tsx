import { useEffect, useState } from "react"


export const Box = () => {

    const [dark,setDark]=useState<number>(0)


         const handleScroll=()=>{

              console.log(window.scrollY/1000)
            if(window.scrollY > 2000){
                setDark(100)
            }else{
            setDark(Math.max(window.scrollY/1000,0.6))
            }
        
           

          }

    useEffect(()=>{

        
        
        window.addEventListener("scroll",handleScroll)


        return ()=>window.removeEventListener("scroll",handleScroll)

    },[])
  return (
    <div className=" flex justify-center items-center">
        <div style={{background:dark!==0?`rgba(0, 0, 0, ${dark})`:`rgba(0, 0, 0, 0.6)`}} className=" fixed top-0 w-[300px] h-[300px]">
                <p>{dark}</p>
        </div>
    </div>
  )
}
