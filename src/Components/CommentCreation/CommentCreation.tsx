
import { IoSend } from "react-icons/io5";
import { useForm } from 'react-hook-form';
import axiosInstance from './../../Axios/AxiosInstance';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FaCamera } from "react-icons/fa6";

export default function CommentCreation({postId}:{postId:string}) {
    
interface TypeOfValues{
    content?:string
    image?:FileList | null
}


    const queryClient = useQueryClient()

 const form= useForm({
    defaultValues:{
        content:"",
        image: null
    }
 }) 
 const{register,handleSubmit,reset}= form
 const formData= new FormData()

 const createComment=()=>{
    return axiosInstance.post(`/posts/${postId}/comments`,formData)
 }

 const handleCreateComment=(values:TypeOfValues)=>{
const content= values?.content
const image= values?.image?.[0]
if(!image && !content){
    return
}
if(content){
    formData.append("content",content)
}
if(image){
    formData.append("image" , image)
}

mutate()
}


 const{ isPending , mutate}=useMutation({
    mutationFn:createComment,
    onSuccess:()=>{
        queryClient.invalidateQueries( {queryKey:["AllComments"]})
         queryClient.invalidateQueries( {queryKey:["AllPosts"]})
           queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
            queryClient.invalidateQueries( {queryKey:["getMyPosts"]})

        toast.success("Comment Created Successfully", {
                    position: "top-right", autoClose: 2000, closeOnClick: true
                   
                  })
                   reset()
 
          },
          onError: () => {
            toast.error("Comment Failed To Create", {
                      position: "top-right", autoClose: 2000, closeOnClick: true
                    })
                      reset()
    }
   
 })
 
return (
  <form onSubmit={handleSubmit(handleCreateComment)} className="w-full mt-5" dir="ltr">
    <div className="bg-white border border-[#EADCF3] rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-300">

      <div className="flex items-center gap-3">

        <div className="flex items-center flex-1 bg-[#FAF7FC] border border-transparent focus-within:border-[#C17BCB] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#F1E7F7] rounded-2xl px-3 sm:px-4 transition-all duration-300">

          <input
            {...register("content")}
            type="text"
            className="w-full min-w-0 bg-transparent py-4 outline-none text-[#76518F] placeholder:text-[#B5AAB9] text-sm sm:text-base"
            placeholder="Write a comment..."
          />

          {/* Camera Icon */}
          <label className="shrink-0 flex items-center justify-center w-9 h-9 rounded-xl text-[#B58ACB] hover:bg-[#F1E7F7] hover:text-[#965DB5] transition-all duration-300 cursor-pointer">
            <input
              {...register("image")}
              type="file"
              hidden
            />
            <FaCamera className="text-2xl cursor-pointer"/>   
           
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            className="shrink-0 cursor-pointer w-10 h-10 ml-1 flex items-center justify-center rounded-xl bg-linear-to-r from-[#A56BC5] via-[#C17BCB] to-[#D995C7] text-white shadow-md shadow-[#C69BE8]/30 hover:scale-105 hover:shadow-lg active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <AiOutlineLoading3Quarters className="animate-spin text-xl" />
            ) : (
              <IoSend className="text-xl" />
            )}
          </button>

        </div>

      </div>

    </div>
  </form>
)
}
