import { useQuery } from "@tanstack/react-query";
import ProfileDesign from "../ProfileDesign/ProfileDesign";
import axiosInstance from './../../Axios/AxiosInstance';
import Loading from './../Loading/Loading';



export default function Profile() {
   
  const getMyProfile=()=>{
    return axiosInstance.get(`/users/profile-data`)
  }
  const {data , isLoading } = useQuery({
    queryKey:["getMyProfile"],
    queryFn:getMyProfile,
    select:(data)=>data?.data?.data?.user
  })
  

 
 if(isLoading){
  return <Loading/>
 }


  return (
    <>
   <title>Profile</title>
    <ProfileDesign data={data} />
    
    
    </>
  )
}

