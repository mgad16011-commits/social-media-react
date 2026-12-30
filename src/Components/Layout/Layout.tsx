import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";


export default function Layout() {
  return (
    <>
    <Navbar/>

    <main className="min-h-screen
      bg-linear-to-br from-purple-100 via-violet-50 to-fuchsia-100 mt-15">
     <Outlet/> 
    </main>
    </>
   
  )
}
