import { createContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { jwtDecode } from "jwt-decode";

interface UserContextType{
    userToken:null|string,
    setUserToken:Dispatch<SetStateAction<string|null>>,
    myId:string|null
}

export const UserContext= createContext <UserContextType>({userToken:null , setUserToken:()=>{}, myId:null})

export function UserContextProvider({children}:{children:ReactNode}) {  



    const [userToken, setUserToken] = useState<null|string>(localStorage.getItem("token"))
    const [myId, setMyId] = useState<string|null>(null)
   useEffect(() => {
     if(userToken){
    const {user}:{user:string} = jwtDecode(userToken);
    console.log("decoooooooooded" , user);
    setMyId(user)
     }
    
   }, [userToken])
   
    

    return <UserContext.Provider value={{userToken , setUserToken , myId}}>
         
     {children}

    </UserContext.Provider>
}