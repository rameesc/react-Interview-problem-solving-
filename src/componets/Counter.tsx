import { useEffect, useRef, useState } from "react"


export const Counter = ({target,title}:{target:number,title:string}) => {

    const [count,setCounter]=useState<number>(0)
    const [starts,setStart]=useState(false)

    const ref=useRef<HTMLDivElement>(null);



    useEffect(()=>{
        const observer = new IntersectionObserver(
            ([entry])=>setStart(entry.isIntersecting),
            {threshold:0.5}
        );

        if(ref.current) observer.observe(ref.current)

      return ()=>observer.disconnect();

    },[])

    useEffect(()=>{

        if(!starts) return

        let start=0;
        let duration=1000;
        let stepTime= Math.abs(Math.floor(duration/target))

        let timer=setInterval(()=>{
            start+=1;
            setCounter(start)
            if(start >= target) {
                clearInterval(timer)
               
            }

        },stepTime)

    },[target,starts])

  return (
    <div  ref={ref} className="bg-red-300 p-5 rounded-2xl flex justify-center items-center flex-col">
        <p className=" font-bold text-[20px]">{title}</p>
        <p className=" font-bold">{count}+</p>
    </div>
  )
}
