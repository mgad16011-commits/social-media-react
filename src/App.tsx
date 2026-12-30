
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import Register from './Components/Register/Register'
import Login from './Components/Login/Login'
import Notfound from './Components/Notfound/Notfound'
import { ToastContainer, toast } from 'react-toastify';
import { useContext } from 'react'
import { CounterContext, CounterContextProvider } from './Context/CounterContext';
import Profile from './Components/Profile/Profile'
import { UserContextProvider } from './Context/UserContext'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'
import AuthRoute from './Components/AuthRoute/AuthRoute'
import {QueryClient , QueryClientProvider} from "@tanstack/react-query"
import PostDetails from './Components/PostDetails/PostDetails'
import {useNetworkState} from 'react-use'
import DetectOffline from './Components/DetectOffline/DetectOffline'
import ChangePassword from './Components/ChangePassword/ChangePassword'
import UserProfile from './Components/UserProfile/UserProfile'
import Notifications from './Components/Notifications/Notifications'




function App() {
  const {online}=useNetworkState()

  useContext(CounterContext)
  const query= new QueryClient()
 const router=createBrowserRouter([
  {path:"" , element:<Layout/>,children:[
    {index:true,element:<ProtectedRoute><Home/></ProtectedRoute>},
    {path:"profile" , element:<ProtectedRoute><Profile/></ProtectedRoute>},
     {path:"changePassword" , element:<ProtectedRoute><ChangePassword/> </ProtectedRoute>},
    {path:"postDetails/:id", element:<ProtectedRoute><PostDetails/></ProtectedRoute>},
    {path:"userProfile/:_id", element:<ProtectedRoute><UserProfile/></ProtectedRoute>},
     {path:"notifications", element:<ProtectedRoute><Notifications/></ProtectedRoute>},
    {path:"register" , element:<AuthRoute><Register/></AuthRoute>},
    {path:"login" , element:<AuthRoute><Login/></AuthRoute>},
    {path:"*",element:<Notfound/>}
  ]}
 ])

  return (
    <>
     {!online && <DetectOffline />}
    <QueryClientProvider client={query}>
    <UserContextProvider>
    <CounterContextProvider>
 <RouterProvider router={router}></RouterProvider>
         <ToastContainer />
    </CounterContextProvider>
    </UserContextProvider>
   </QueryClientProvider>
    </>
  )
}

export default App
