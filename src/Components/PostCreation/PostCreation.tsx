
import { useRef, useState } from "react";
import axiosInstance from './../../Axios/AxiosInstance';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import ModalComponent from "../ModalComponent/ModalComponent";  


interface TypeOfPostCreation{
  width?:boolean
  photo?:string
  
}

export default function PostCreation({width,photo}:TypeOfPostCreation) {
 const [isOpen, setIsOpen] = useState(false)
 const [isUploaded, setIsUploaded] = useState<string|null>(null)
 const textInput= useRef<HTMLTextAreaElement>(null)
 const imageInput= useRef<HTMLInputElement>(null)
  const queryClient =useQueryClient()

  function prepareData(){
  const body =textInput?.current?.value
  const image =imageInput?.current?.files?.[0]
  const formData=new FormData
  if(body){
    formData.append("body" , body)
  }
  if(image){
    formData.append("image",image)
  }
  return formData
}


 const createPost=()=>{
  return axiosInstance.post(`/posts`,prepareData())
 }

 const {mutate} = useMutation({
  mutationFn:createPost,
  onSuccess: () => {
    queryClient.invalidateQueries({queryKey:["AllPosts"]})
     queryClient.invalidateQueries({queryKey:["getMyProfile"]})
    toast.success("Post Created Successfully", {
            position: "top-right", autoClose: 2000, closeOnClick: true
          })
           setIsUploaded(null)
    
  },
  onError: () => {
    toast.error("Post Failed To Create", {
              position: "top-right", autoClose: 2000, closeOnClick: true
            })
             setIsUploaded(null)
  }
});



 const handleImagePreview=(e:React.ChangeEvent<HTMLInputElement>)=>{
 const image=e?.target?.files?.[0]
if(!image){
  return
}
 const path= URL.createObjectURL(image)
 console.log(path);
 
setIsUploaded(path)

 }
 const handleRemoveImage=()=>{
  setIsUploaded(null)
 }


return (
  <>
    <div className={`w-full sm:w-[80%] md:w-[70%] mx-auto py-5 px-2 ${
      width ? "lg:w-[60%]" : "lg:w-full"
    }`}>

      <div className="bg-white border border-[#F0E8F6] rounded-3xl p-4 sm:p-5 shadow-lg shadow-[#B99AE8]/10 hover:shadow-xl hover:shadow-[#C69BE8]/15 transition-all duration-300">

        <div className="flex items-center gap-4">

          {/* User Avatar */}
          <div className="avatar shrink-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full ring-2 ring-[#E5D3F0] ring-offset-2 overflow-hidden">
              <img
                alt="User Avatar"
                src={photo || "https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Create Post Input */}
          <input
            onClick={() => setIsOpen(true)}
            type="text"
            placeholder="What's on your mind?"
            className="w-full min-w-0 p-4 sm:p-5 rounded-2xl bg-[#FAF7FC] border border-transparent text-slate-700 placeholder:text-[#B5A5C0] text-sm sm:text-base outline-none cursor-pointer hover:bg-[#F8F0FA] hover:border-[#EADCF3] focus:bg-[#F8F0FA] transition-all duration-300"
            readOnly
          />

        </div>

        {/* Bottom Divider */}
        <div className="border-t border-[#F0E8F6] mt-5 pt-4">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-2 text-slate-400 text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-linear-to-r from-[#A56BC5] to-[#D995C7]"></span>
              Share your moments with everyone
            </div>

            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-[#A56BC5] to-[#D995C7] text-white text-sm font-semibold shadow-md shadow-[#C69BE8]/20 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <span>+</span>
              Create Post
            </button>

          </div>

        </div>

      </div>

      {/* Modal */}
      <ModalComponent
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        isUploaded={isUploaded}
        textInput={textInput}
        imageInput={imageInput}
        handleRemoveImage={handleRemoveImage}
        mutate={mutate}
        handleImagePreview={handleImagePreview}
        buttonText="Create Post"
        buttonType="Create Post"
        placeholderText="What's on your mind?"
      />

    </div>
  </>
)


}
