import type React from "react"
import { useState } from "react"

type RenderProsp={
    render:(x:number,y:number)=>React.ReactNode
}
export const DataProvider = ({ render}:RenderProsp) => {

    const [position,setPosition]=useState({x:0,y:0})

    const handleMouseMove=(e:React.MouseEvent)=>{
        setPosition({x:e.clientX,y:e.clientY})

    }
  return (
    <div onMouseMove={handleMouseMove} className="h-[300px] bg-red-500">
           {/* {render(position)} */}
    </div>
  )
}
