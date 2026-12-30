import { useRef, useState } from "react";
import type { ProfileType } from "../../Types/Profile.Type";
import { MdOutlinePostAdd } from "react-icons/md";
import { FaBookmark } from "react-icons/fa";
import axiosInstance from './../../Axios/AxiosInstance';
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { PostType } from "../../Types/Post.Type";
import CardPost from './../CardPost/CardPost';
import {Button, Dropdown} from "@heroui/react";
import { RiImageUploadFill } from "react-icons/ri";
import ModalComponent from "../ModalComponent/ModalComponent";
import { toast } from "react-toastify";
import PostCreation from "../PostCreation/PostCreation";


interface TypeOfProfile{
    data:ProfileType,
    posts?:PostType[]  
}



export default function ProfileDesign({data}:TypeOfProfile) {
   const [activeTab, setActiveTab] = useState<"posts" | "saved" >("posts")
    const [isOpen, setIsOpen] = useState(false)
    const imageInput= useRef<HTMLInputElement>(null)
    const [isUploaded, setIsUploaded] = useState<string|null>(null)
   
       const queryClient =useQueryClient()
  
   

   const getMyPosts=()=>{
    return axiosInstance.get(`/users/${data.id}/posts`)
   }
 
   const {data:posts} = useQuery({
    queryKey:["getMyPosts" ,data.id],
    queryFn:getMyPosts,
    select:(data)=>data?.data?.data?.posts
   })
 
  console.log("mypostssssss" , posts);
  

// getbookmark////////
const getBookMark=()=>{
  return axiosInstance.get(`/users/bookmarks`)
}
const{data:save} = useQuery({
  queryKey:["bookMarkPosts"],
  queryFn:getBookMark,
  select:(data)=>data?.data?.data?.bookmarks
})
console.log("BOOKMARK RESPONSE:", save);
console.log("BOOKMARK COUNT:", data?.bookmarksCount);
  ///////// upload photooooooooo///////////

  
    function prepareData(){
    const photo =imageInput?.current?.files?.[0]
    const formData=new FormData
   
    if(photo){
      formData.append("photo",photo)
    }
    return formData
  }
  
 
   const uploadProfilePhoto=()=>{
    return axiosInstance.put(`/users/upload-photo`,prepareData())
   }
  
   const {mutate} = useMutation({
    mutationFn:uploadProfilePhoto,
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey:["AllPosts"]})
      queryClient.invalidateQueries({queryKey:["getMyProfile"]})
       queryClient.invalidateQueries( {queryKey:["Details"]})
      queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
      
     
     
      toast.success("Upload Photo Successfully", {
              position: "top-right", autoClose: 2000, closeOnClick: true
            })
          
      
    },
    onError: () => {
      toast.error("Photo failed to Upload", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })
               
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
    <div className="min-h-screen bg-[#FAF7FC] py-8 px-4 sm:px-6">

      <div className="max-w-7xl mx-auto w-full">

        {/* Profile Cover */}
        <div className="relative h-52 sm:h-64 rounded-t-[2rem] overflow-hidden
          bg-linear-to-r from-[#76518F] via-[#A56BC5] to-[#D995C7]">

          <div className="absolute inset-0 bg-linear-to-tr
            from-[#76518F]/30 to-transparent" />

          <div className="absolute -top-20 -right-10 w-72 h-72
            bg-[#E6B8E8]/20 rounded-full blur-3xl" />

          <div className="absolute bottom-0 left-10 w-52 h-52
            bg-[#F4C6DF]/20 rounded-full blur-3xl" />

        </div>

        {/* Profile Content */}
        <div className="relative bg-white rounded-[2rem] shadow-xl
          shadow-[#B99AE8]/15 border border-[#F0E8F6]
          mx-2 sm:mx-4 -mt-12 sm:-mt-14 p-5 sm:p-8">

          {/* User Info + Stats */}
          <div className="flex flex-col lg:flex-row
            lg:items-center justify-between gap-7">

            {/* User Info */}
            <div className="flex flex-col sm:flex-row
                items-center justify-center sm:justify-start
                gap-5 text-center sm:text-left">

              <Dropdown>
                <Button
                  aria-label="Profile photo menu"
                  className="p-0 bg-transparent border-0 outline-none"
                >
                  <div className="w-20 h-20 rounded-full
                    bg-linear-to-tr from-[#A56BC5] to-[#F0C3DD]
                    shadow-md shadow-[#C69BE8]/20">

                    <div className="w-full h-full rounded-full overflow-hidden
                      border-[3px] border-white bg-[#FAF7FC]">

                      <img
                        src={data?.photo}
                        alt={data?.username}
                        className="w-full h-full object-cover"
                      />

                    </div>
                  </div>
                </Button>

                <Dropdown.Popover>
                  <Dropdown.Menu className="min-w-52 p-2 rounded-2xl
                    bg-white shadow-xl border border-[#F0E8F6]">

                    <Dropdown.Item
                      onClick={()=>setIsOpen(true)}
                      id="upload Profile Photo"
                      textValue="Upload Profile Photo"
                      className="rounded-xl px-3 py-3 text-[#965DB5]
                        hover:bg-[#FAF3FC] cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#F1E7F7]
                          flex items-center justify-center">
                          <RiImageUploadFill className="text-[#A56BC5]" />
                        </div>

                        <span className="text-sm font-semibold">
                          Upload Photo
                        </span>
                      </div>
                    </Dropdown.Item>

                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>

              <div className="flex flex-col justify-center items-center sm:items-start">

                <h1 className="text-xl sm:text-3xl font-bold text-slate-800">
                  {data?.name}
                </h1>

                <p className="text-[#A56BC5] font-medium mt-1">
                  @{data?.username}
                </p>

                <span className="inline-flex items-center gap-2
                  mt-3 px-4 py-1.5 rounded-full
                  bg-[#F1E7F7] text-[#965DB5]
                  text-xs font-semibold">

                  <span className="w-2 h-2 rounded-full bg-[#A56BC5]" />
                  Route Posts Member
                </span>

              </div>
            </div>

            <ModalComponent
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              isUploaded={isUploaded}
              imageInput={imageInput}
              mutate={mutate}
              handleRemoveImage={handleRemoveImage}
              handleImagePreview={handleImagePreview}
              buttonText="Upload Your Photo"
              buttonType="Upload Your Photo"
              placeholderText="Upload Your Photo"
              upload={true}
            />

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full lg:w-auto">

              {[
                { title: "FOLLOWERS", count:data?.followersCount },
                { title: "FOLLOWING", count: data?.followingCount },
                { title: "BOOKMARKS", count:data?.bookmarksCount },
              ].map((item) => (
                <div
                  key={item.title}
                  className="min-w-0 sm:min-w-28 rounded-2xl
                    bg-[#FAF7FC] border border-[#F0E8F6]
                    px-2 sm:px-5 py-4 text-center
                    hover:bg-[#F5ECF8] hover:-translate-y-1
                    transition-all duration-300"
                >
                  <p className="text-[9px] sm:text-[11px]
                    font-bold tracking-wider text-[#A56BC5]">
                    {item.title}
                  </p>

                  <p className="text-2xl sm:text-3xl font-bold
                    text-[#76518F] mt-2">
                    {item.count}
                  </p>
                </div>
              ))}

            </div>
          </div>

          {/* About + Posts Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-8">

            {/* About */}
            <div className="lg:col-span-2 rounded-2xl
              bg-linear-to-br from-[#FAF7FC] to-[#FCF1F7]
              border border-[#F0E8F6] p-5 sm:p-6">

              <h2 className="font-bold text-slate-800 mb-5
                flex items-center gap-2 text-2xl">

                <span className="w-8 h-8 rounded-xl bg-[#EADCF3]
                  text-[#965DB5] flex items-center justify-center">
                  ✦
                </span>
                About
              </h2>

              <div className="space-y-4 text-sm text-slate-600">

                <p className="flex items-center gap-3">
                  <span className="text-[#A56BC5]">✉</span>
                  {data?.email}
                </p>

                <p className="flex items-center gap-3">
                  <span className="text-[#A56BC5]">●</span>
                  Active on Route Posts
                </p>

              </div>
            </div>

            {/* Posts Information */}
            <div className="flex flex-col gap-3">

              <div className="flex-1 rounded-2xl bg-[#FAF7FC]
                border border-[#F0E8F6] p-5
                hover:bg-[#F5ECF8] transition-all">

                <p className="text-xs font-bold tracking-wider
                  text-[#A56BC5]">
                  MY POSTS
                </p>

                <p className="text-3xl font-bold text-[#76518F] mt-2">
                  {posts?.length}
                </p>

              </div>

              <div className="flex-1 rounded-2xl bg-[#FCF3F8]
                border border-[#F3E3EF] p-5
                hover:bg-[#F9EAF3] transition-all">

                <p className="text-xs font-bold tracking-wider
                  text-[#C17BAF]">
                  SAVED POSTS
                </p>

                <p className="text-3xl font-bold text-[#965D8A] mt-2">
                  {save?.length}
                </p>

              </div>

            </div>
          </div>

          {/* Profile Tabs */}
          <div className="flex items-center gap-6 sm:gap-8
            mt-8 border-b border-[#F0E8F6]">

            <button
              onClick={()=>setActiveTab("posts")}
              className={`relative flex items-center gap-2 py-4 text-sm transition-colors
                ${activeTab === "posts"
                  ? "font-bold text-[#965DB5] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.75 after:bg-linear-to-r after:from-[#A56BC5] after:to-[#D995C7] after:rounded-full"
                  : "font-semibold text-slate-400 hover:text-[#A56BC5]"
                }`}
            >
              <MdOutlinePostAdd className="text-xl" />
              My Posts
            </button>

            <button
              onClick={()=>setActiveTab("saved")}
              className={`relative flex items-center gap-2 py-4 text-sm transition-colors
                ${activeTab === "saved"
                  ? "font-bold text-[#965DB5] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.75 after:bg-linear-to-r after:from-[#A56BC5] after:to-[#D995C7] after:rounded-full"
                  : "font-semibold text-slate-400 hover:text-[#A56BC5]"
                }`}
            >
              <FaBookmark className="text-xl"/>
              Saved
            </button>

          </div>

        </div>

        {/* Posts Area */}
        <PostCreation width={true} photo={data?.photo}/>

        <div className="mt-6 w-full">

          {/* My Posts */}

          {activeTab === "posts" && (
            posts?.length > 0 ? (
              posts.map((post: PostType) => (
                <CardPost post={post} key={post.id} width={true} isTopComment={true}/>
              ))
            ) : (
              <div className="
            flex flex-col items-center justify-center
            text-center bg-white border border-[#F0E8F6]
             rounded-3xl shadow-sm shadow-[#B99AE8]/10
             py-14 px-5 mt-8
             w-full sm:w-[80%] md:w-[70%] lg:w-[60%]
             mx-auto
                            ">
                <div className="w-20 h-20 rounded-full
                
                  bg-linear-to-br from-[#F1E7F7] to-[#F9E8F2]
                  flex items-center justify-center mb-5">

                  <MdOutlinePostAdd className="text-4xl text-[#A56BC5]" />
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                  No Posts Yet!
                </h2>

                <p className="text-sm text-slate-500 mt-2 max-w-sm leading-6">
                  You haven't shared any posts yet. Start sharing your thoughts!
                </p>

                <div className="w-12 h-1 rounded-full bg-linear-to-r from-[#A56BC5] to-[#D995C7] mt-6" />
              </div>
            )
          )}

          {/* Saved Posts */}
          {activeTab === "saved" && (
            save?.length > 0 ? (
              save.map((post: PostType) => (
                <CardPost post={post} key={post.id} width={true} isTopComment={true}/>
              ))
            ) : (
              <div className="
            flex flex-col items-center justify-center
            text-center bg-white border border-[#F0E8F6]
             rounded-3xl shadow-sm shadow-[#B99AE8]/10
             py-14 px-5 mt-8
             w-full sm:w-[80%] md:w-[70%] lg:w-[60%]
             mx-auto
                            ">

                <div className="w-20 h-20 rounded-full
                  bg-linear-to-br from-[#F1E7F7] to-[#F9E8F2]
                  flex items-center justify-center mb-5">

                  <FaBookmark className="text-3xl text-[#A56BC5]" />
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                  No Saved Posts Yet!
                </h2>

                <p className="text-sm text-slate-500 mt-2 max-w-sm leading-6">
                  You haven't saved any posts yet. Save your favorite posts to find them here!
                </p>

                <div className="w-12 h-1 rounded-full bg-linear-to-r from-[#A56BC5] to-[#D995C7] mt-6" />
              </div>
            )
          )}

        </div>

      </div>

    </div>
)
}
