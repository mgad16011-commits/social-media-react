import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { AiOutlineLike } from "react-icons/ai";
import { CiEdit, CiShare2 } from "react-icons/ci";
import { FiMessageCircle } from "react-icons/fi";
import type { PostType } from "../../Types/Post.Type";
import  dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import SingleComment from "../SingleComment/SingleComment";
import { Link } from 'react-router-dom';
import type { AllCommentsType } from "../../Types/AllComments.Type";
import CommentCreation from "../CommentCreation/CommentCreation";
import {Button, Dropdown, Kbd, Label} from "@heroui/react";
import { FaRegBookmark } from "react-icons/fa";
import { FaRegThumbsUp, FaRegTrashCan, FaThumbsUp } from "react-icons/fa6";
import { UserContext } from "../../Context/UserContext";
import { useContext, useRef, useState, type Dispatch, type SetStateAction } from "react";
import axiosInstance from './../../Axios/AxiosInstance';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import ModalComponent from './../ModalComponent/ModalComponent';
import { GoBookmarkSlash } from "react-icons/go";
import SharePreview from "../SharePreview/SharePreview";



interface CardPostTypes{
  post:PostType,
  comments?:AllCommentsType[],
  isTopComment?:boolean 
  width?:boolean
  showComments?:boolean
  setShowComments?:Dispatch<SetStateAction<boolean>>
  postDetails?:boolean
  

}


export default function CardPost({post,comments,isTopComment,width,showComments,setShowComments,postDetails}:CardPostTypes) {
    dayjs.extend(relativeTime);
    const{myId}=useContext(UserContext)
    const queryClient= useQueryClient()
     const [isOpen, setIsOpen] = useState(false)
      const [isOpenShare, setIsOpenShare] = useState(false)
     const [isUploaded, setIsUploaded] = useState<string|null>(null)
     const textInput= useRef<HTMLTextAreaElement>(null)
     const textInputShare= useRef<HTMLTextAreaElement>(null)
     const imageInput= useRef<HTMLInputElement>(null)
     const liked= post?.likes?.includes(myId)
   
   
    
    const deletePost=()=>{
      return axiosInstance.delete(`/posts/${post.id}`)
    }
    const {mutate} = useMutation({
      mutationFn:deletePost,
      onSuccess:()=>{
               queryClient.invalidateQueries( {queryKey:["AllPosts"]})
               queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
                    queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
      
              toast.success("Post Deleted Successfully", {
                          position: "top-right", autoClose: 2000, closeOnClick: true
                         
                        })

                },
                onError: () => {
                  toast.error("Post Failed to delete", {
                            position: "top-right", autoClose: 2000, closeOnClick: true
                          })
                            
          }
         
    })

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
    
    
     const updatePost=()=>{
      return axiosInstance.put(`/posts/${post.id}`,prepareData())
     }
    
     const {mutate:updating} = useMutation({
      mutationFn:updatePost,
      onSuccess: () => {
                 queryClient.invalidateQueries( {queryKey:["AllPosts"]})
                 queryClient.invalidateQueries( {queryKey:["Details"]})
                 queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
                    queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
        toast.success("Post Updated Successfully", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })
              setIsUploaded(null)
               
        
      },
      onError: () => {
        toast.error("Post Failed To Update", {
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




     const likeAndUnLikePost=()=>{
     return axiosInstance.put(`/posts/${post.id}/like`)

     }

     const {mutate:likeAndUnLike}= useMutation({
      mutationFn:likeAndUnLikePost,
       onSuccess: () => {
                 queryClient.invalidateQueries( {queryKey:["AllPosts"]})
                  queryClient.invalidateQueries( {queryKey:["Details"]})
                  queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
                    queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
                    
       if(liked){
         toast.success("unlike post", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })}
              else{
                toast.success("like post", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })
              }
       }

     })

  // bookmark///
  const bookAndUnBookMarkPost=()=>{
    return axiosInstance.put(`/posts/${post.id}/bookmark`)
  }
  const{mutate:bookAndUnBookMark}=useMutation({
    mutationFn:bookAndUnBookMarkPost,
      onSuccess: () => {
                 queryClient.invalidateQueries( {queryKey:["AllPosts"]})
                  queryClient.invalidateQueries( {queryKey:["Details"]})
                   queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
                    queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
                     queryClient.invalidateQueries( {queryKey:["bookMarkPosts"]})
       if(post.bookmarked){
         toast.success("unSave post", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })}
              else{
                toast.success("Save post", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })
              }
       },
       onError:() => {
         toast.error("Failed to Save post", {
                position: "top-right", autoClose: 2000, closeOnClick: true}
         )}


  })

    //  sharePost /////////
 const prepareDataShare=()=>{
    const body= textInputShare?.current?.value
    console.log(body);
    
    const formData= new FormData
    if(body){
      formData.append("body" , body)
    }
    return formData
    
 }

    const sharePost = () => {
  return axiosInstance.post(
    `/posts/${post.id}/share`,
    prepareDataShare(),
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
};
  const {mutate:sharing} = useMutation({
    mutationFn:sharePost,
     onSuccess: ()=> {
                 queryClient.invalidateQueries( {queryKey:["AllPosts"]})
                 queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
                    queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
        toast.success("Post Shared Successfully", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })
 
      },
      onError: (error:any) => {
        toast.error("Post Failed To Share", {
                  position: "top-right", autoClose: 2000, closeOnClick: true
                })
                 console.log("ERROR DATA:", error.response?.data);
    console.log("ERROR MESSAGE:", error.response?.data?.message);
    console.log("STATUS:", error.response?.status);
 
      }
      
  })
    
   
    



return (
  <>
    <div className={`w-full sm:w-[80%] md:w-[70%] mx-auto py-5 px-2 ${
      width ? "lg:w-[60%]" : "lg:w-full"
    }`}>
      <div className="bg-white rounded-3xl shadow-md shadow-[#B99AE8]/10 border border-[#F0EAF8] mt-5 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#C69BE8]/15">

        {/* Header */}
        <div className="p-5 sm:p-6 flex items-center justify-between">

          <div className="flex items-center gap-3 min-w-0">

            <img
              src={post?.user?.photo}
              alt={post?.user?.name}
              className="size-12 rounded-full object-cover ring-2 ring-[#EDE2FA] ring-offset-2 shrink-0"
            />

            <div className="min-w-0">
              <Link to={`/userProfile/${post?.user?._id}`} className="text-sm sm:text-base font-bold text-slate-800 truncate cursor-pointer">
                {post?.user?.name}
              </Link>

              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="text-slate-400 text-xs font-medium">
                  @{post?.user?.username}
                </span>

                <span className="size-1 rounded-full bg-[#D9B8ED]"></span>

                <span className="text-slate-400 text-xs">
                  {dayjs(post?.createdAt).fromNow()}
                </span>
              </div>
            </div>
          </div>

          {/* Dropdown */}
          <Dropdown>
            <Button aria-label="Menu" variant="secondary" className="rounded-xl hover:bg-[#F8F2FC]">
              <HiOutlineDotsHorizontal className="text-xl text-slate-500" />
            </Button>

            <Dropdown.Popover>
              <Dropdown.Menu>
                {/* savePostttt */}
                <Dropdown.Item onClick={()=>bookAndUnBookMark()} id="save post" textValue="save post">
                  {post?.bookmarked? <>
                    <GoBookmarkSlash className="size-4 shrink-0 text-muted" />
                    <Label>UnSave Post</Label>
                  </>:<>
                    <FaRegBookmark className="size-4 shrink-0 text-muted" />
                    <Label>Save Post</Label>
                  </>}
                  <Kbd className="ms-auto" slot="keyboard" variant="light">
                    <Kbd.Abbr keyValue="command" />
                    <Kbd.Content>O</Kbd.Content>
                  </Kbd>
                </Dropdown.Item>

                {myId === post?.user?._id && <>
                  <Dropdown.Item
                    onClick={() => setIsOpen(true)}
                    id="update post"
                    textValue="update post"
                  >
                    <CiEdit className="size-4 shrink-0 text-muted" />
                    <Label>Update Post</Label>
                    <Kbd className="ms-auto" slot="keyboard" variant="light">
                      <Kbd.Abbr keyValue="command" />
                      <Kbd.Content>S</Kbd.Content>
                    </Kbd>
                  </Dropdown.Item>

                  <Dropdown.Item
                    onClick={() => mutate()}
                    id="delete-post"
                    textValue="Delete post"
                    variant="danger"
                  >
                    <FaRegTrashCan className="size-4 shrink-0 text-danger" />
                    <Label>Delete Post</Label>
                    <Kbd className="ms-auto" slot="keyboard" variant="light">
                      <Kbd.Abbr keyValue="command" />
                      <Kbd.Abbr keyValue="shift" />
                      <Kbd.Content>D</Kbd.Content>
                    </Kbd>
                  </Dropdown.Item>
                </>}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>

          <ModalComponent
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            isUploaded={isUploaded}
            textInput={textInput}
            imageInput={imageInput}
            handleRemoveImage={handleRemoveImage}
            mutate={updating}
            handleImagePreview={handleImagePreview}
            buttonText="Update Post"
            buttonType="Update Post"
            placeholderText="Update Your Post"
            post={post}
            body={post?.body}
          />

        </div>

        {/* Post Body */}
        <div className="px-5 sm:px-6 pb-5 space-y-4">
          {post?.body && (
            <h2 className="text-slate-700 text-sm sm:text-base leading-8 font-medium whitespace-pre-wrap wrap-break-words">
              {post?.body}
            </h2>
          )}

          {post?.image && (
            <figure className="overflow-hidden rounded-2xl bg-[#FAF6FD] border border-[#F0EAF8]">
              <img
                src={post?.image}
                alt={post?.body}
                className="w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </figure>
          )}

          {/* shaaaaaaaaaaaaaaaare */}
          {post?.isShare && post?.sharedPost &&
            <SharePreview post={post.sharedPost} />
          }

        </div>

        {/* Statistics */}
        <div className="px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-2">
            <div className="bg-linear-to-br from-[#F0E5FC] to-[#FCEAF5] text-[#A56BC5] rounded-full p-2">
              <AiOutlineLike className="text-base" />
            </div>

            <p className="text-slate-500 text-xs sm:text-sm font-medium">
              {post?.likesCount} likes
            </p>
          </div>

          <div className="flex items-center gap-4 text-slate-400 text-xs sm:text-sm">

            <div className="flex items-center gap-1.5">
              <CiShare2 className="text-lg" />
              <p>{post?.sharesCount} shares</p>
            </div>

            <div className="flex items-center gap-1.5">
              <FiMessageCircle className="text-base" />
              <p>{post?.commentsCount} comments</p>
            </div>

            <h6 className="text-[#A56BC5] font-semibold hover:bg-[#FAF3FC] px-3 py-2 rounded-xl transition-all duration-200">
              <Link to={`/postDetails/${post?.id}`}>
                View Details
              </Link>
            </h6>

          </div>

        </div>

        <div className="border-t border-[#F0EAF8] w-[92%] mx-auto"></div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-2 p-3 sm:p-4">

          {/* Like */}
          <button
            onClick={() => likeAndUnLike()}
            type="button"
            aria-label={liked ? "Unlike post" : "Like post"}
            className={`flex items-center cursor-pointer justify-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
              liked
                ? "text-[#9655BD] bg-linear-to-r from-[#F0E5FC] to-[#FCEAF5] hover:from-[#E9D9F8] hover:to-[#F8DFF0]"
                : "text-slate-500 hover:text-[#A05FC2] hover:bg-[#FAF3FC]"
            }`}
          >
            {liked ? (
              <FaThumbsUp className="text-base" />
            ) : (
              <FaRegThumbsUp className="text-base" />
            )}

            {liked ? "Unlike" : "Like"}
          </button>

          {/* Comment */}
          <button
            className="flex items-center cursor-pointer justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-slate-500 transition-all duration-300 hover:bg-[#FAF3FC] hover:text-[#A05FC2] active:scale-95"
          >
            <FiMessageCircle className="text-xl" />
            <span>Comment</span>
          </button>

          {/* Share */}
          <button
            onClick={()=>setIsOpenShare(true)}
            className="flex items-center cursor-pointer justify-center gap-2 py-3 text-slate-500 rounded-xl text-sm font-semibold transition-all duration-300 hover:bg-[#FAF3FC] hover:text-[#A05FC2] active:scale-95"
          >
            <CiShare2 className="text-xl" />
            <span>Share</span>
          </button>

          <ModalComponent
            isOpen={isOpenShare}
            setIsOpen={setIsOpenShare}
            mutate={sharing}
            textInput={textInputShare}
            buttonText="Share Post"
            buttonType="Share Post"
            placeholderText="Say Something about This"
            post={post}
            isShare={true}
            body={post?.body}
          />

        </div>

        {/* Comment Creation */}
        <div className="px-4 sm:px-5 pb-5">
          <CommentCreation postId={post?.id} />
        </div>

        {/* Top Comment */}
        {post?.topComment && (
          <div className="px-5 pb-3">
            <SingleComment
              comment={post?.topComment}
              isTopComment={isTopComment}
              showComments={showComments}
              setShowComments={setShowComments}
              postDetails={postDetails}
              post={post}
            />
          </div>
        )}

        {/* All Comments */}
        <div className="px-5 pb-5 space-y-3">
          {comments?.filter(
            (comment) => comment?._id !== post?.topComment?._id
          ).map((comment) => (
            <SingleComment
              comment={comment}
              key={comment._id}
              post={post}
            />
          ))}
        </div>

      </div>
    </div>
  </>
)

}

