import { useState } from "react"
import { Tabe } from "./Tabe"
import { Settings } from "./Settings"
import { Intersing } from "./Intersing"
import { Profial } from "./Profial"
import { data } from "react-router-dom"
import { UserData } from "../types/type"


export const Container = () => {

    const [activeTab,setActiveTab]=useState(0)

    const [error,setErrorMessage]=useState({
        name:'',
        email:'',
        age:'',
        in:''
    })

    const [userData,setUserData]=useState<UserData>({
        name:'ramees',
        age:18,
        email:'ramees@gmail',
        intersting:['code','skating']
    })

    const tabs=[
        {
            id:1,
            name:"Settings",
            componet:Settings,
            validatin:()=>{

                let err={
                    name:'',
                    email:'',
                    age:'',
                    in:''
                } 
                if(!userData.name){
                   err.name='name is required!'

                }

                if(userData.name.length < 2){
                  err.name='name charachter should be greater then 2'
                }

                if(userData.age < 18){
                  err.age='age should be greater then 17'
                }

                if(userData.email.length <3){
                    err.email='email is required'
                }

                setErrorMessage(err)
               return err.age || err.email || err.name ?false:true
            }
        
        },
        {
            id:2,
            name:"Intersting",
            componet:Intersing,
             validatin:()=>{

                
                let err={
                    name:'',
                    email:'',
                    age:'',
                    in:''
                } 

                if(userData.intersting.length <=1 ){
                    err.in='Select atleast one item'
                }

                setErrorMessage(err)
                return err.in ? false:true
             }
          
        },
        {
            id:1,
            name:"Profial",
            componet:Profial,
             validatin:()=>{
                return true
             }
           
        },
    ]
    const ActiveComponet=tabs[activeTab].componet

    const nextHandle=()=>{
        if(!tabs[activeTab].validatin()) return
        setActiveTab((pr)=>pr+1)
        
    }
    const preHandle=()=>{
       setActiveTab((pr)=>pr-1)
    }
    const submitHandle=()=>{
        console.log(userData)

    }
  return (

    
    <div className="m-5">
        <div className="flex  ">
            {tabs.map((itme,index)=>(
                <Tabe
                  key={index}
                 title={itme.name}
                 active={index}
                 activedTabel={index==activeTab}
                 setActiveTab={setActiveTab}
                 validatoin={()=>tabs[activeTab].validatin()}
                   error={error}

                 />
            ))}
        </div>
        <div className="bg-amber-50 rounded-[5px] border-1 h-[300px] p-5">
            <ActiveComponet
             error={error}
            
            data={userData}
            setUserData={setUserData}
          
            />
        </div>
        <div className="flex gap-2 mt-3">
          

           {activeTab > 0 && 
           <button 
           onClick={preHandle}
           className="bg-blue-700 text-white p-2 cursor-pointer">Pre</button>}
            {activeTab < tabs.length-1 &&
             <button 
               onClick={nextHandle}
                className="bg-blue-700 text-white p-2 cursor-pointer">Next</button>
            }
           
           {activeTab == tabs.length-1 && 
        
            <button onClick={submitHandle} className="bg-blue-700 text-white p-2 cursor-pointer">submit</button>
            }

        </div>
    </div>
  )
}
