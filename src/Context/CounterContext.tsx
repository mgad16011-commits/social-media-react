import { createContext, useState, type Dispatch, type SetStateAction } from "react";
import { type ReactNode } from "react";


interface counterContextType{
    counter:number,
    setCounter: Dispatch<SetStateAction<number>>
    changeCount:()=> void
}



export const CounterContext = createContext <counterContextType>({counter:0 , setCounter:()=>{} , changeCount:()=>{}})

export  function CounterContextProvider({children}:{children:ReactNode}) {

const [counter, setCounter] = useState(0)
  function changeCount() {
    setCounter(Math.round(Math.random() * 100))
  }
return <CounterContext.Provider value={{counter , setCounter , changeCount}}>
{children}
</CounterContext.Provider>
}