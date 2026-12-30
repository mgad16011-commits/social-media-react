import { useQuery } from "@tanstack/react-query"
import {  useNavigate, useParams } from "react-router-dom"
import axiosInstance from './../../Axios/AxiosInstance';
import CardPost from "../CardPost/CardPost";
import { FaArrowLeft } from "react-icons/fa";
import Loading from './../Loading/Loading';
import { useState } from "react";

export default function PostDetails() {
const navigate = useNavigate();
const {id} =useParams()
const [showComments, setShowComments] = useState(false)

const getAllDetails=()=>{
    return axiosInstance.get(`/posts/${id}`)
}

const {data , isLoading}=useQuery({
    queryKey:["Details" , id],
    queryFn:getAllDetails,
    select:(data)=>data?.data?.data?.post
})
console.log(data);



// AllComments/////////////////////////////////////////////
const getAllComments=()=>{
  return axiosInstance.get(`/posts/${id}/comments?page=1&limit=10`)
}
 const {data:comments}=useQuery({
  queryKey:["AllComments" , id],
  queryFn:getAllComments,
  select:(data)=>data.data.data.comments,
  enabled:showComments
  

 })
console.log("AllComments",comments);

if(isLoading){

return <Loading/>
}
 
return (
  <>
    <title>PostDetails</title>

    <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[60%] mx-auto mt-12">
      <div className="relative">

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="
            w-fit inline-flex items-center gap-2
            bg-white/95 text-[#76518F] font-semibold text-sm
            px-4 sm:px-5 py-2.5
            rounded-xl border border-[#EADCF3]
            shadow-md shadow-[#B99AE8]/10
            transition-all duration-300 cursor-pointer
            hover:bg-linear-to-r hover:from-[#A56BC5] hover:via-[#C17BCB] hover:to-[#D995C7]
            hover:text-white hover:border-transparent hover:shadow-lg hover:shadow-[#C69BE8]/20
            active:scale-[0.98]
            mt-10 sm:mt-12 md:mt-14 lg:mt-16
            ms-1 sm:ms-3 md:ms-6 lg:ms-10
          "
        >
          <FaArrowLeft />
          <span>Back</span>
        </button>

      </div>

      <CardPost
        post={data}
        comments={comments}
        showComments={showComments}
        setShowComments={setShowComments}
        postDetails={true}
      />
    </div>
  </>
)

}