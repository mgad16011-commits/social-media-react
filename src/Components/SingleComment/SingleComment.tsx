import { useContext, useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { PostType, TopComment } from "../../Types/Post.Type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Dropdown, Label} from "@heroui/react";
import { UserContext } from "../../Context/UserContext";
import { CiEdit } from "react-icons/ci";
import { FaRegTrashCan } from "react-icons/fa6";
import ModalComponent from "../ModalComponent/ModalComponent";
import axiosInstance from "../../Axios/AxiosInstance";
import { toast } from "react-toastify";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import type { AllCommentsType } from "../../Types/AllComments.Type";
import { FaRegThumbsUp, FaThumbsUp } from "react-icons/fa";


interface SingleCommentProps{
  comment:TopComment | AllCommentsType,
  isTopComment?:boolean,
  showComments?:boolean,
  setShowComments?:Dispatch<SetStateAction<boolean>>
  postDetails?:boolean
  post:PostType
  

}
export interface ReplyType {
  _id: string;
  content: string;
  image:string;
  commentCreator: {
    _id: string;
    name: string;
    photo: string;
    username: string;
  };
  createdAt: string;
}

export default function SingleComment({comment,isTopComment,postDetails,setShowComments, showComments,post}:SingleCommentProps) {
  const{myId}=useContext(UserContext)
    const queryClient= useQueryClient()
     const [isOpen, setIsOpen] = useState(false)
       const [isOpenReply, setIsOpenReply] = useState(false)
      const textInput= useRef<HTMLTextAreaElement>(null)
        const imageInput= useRef<HTMLInputElement>(null)
        const [isUploaded, setIsUploaded] = useState<string|null>(null)
        const [showReply, setShowReply] = useState(false)
        const liked= comment?.likes?.includes(myId)
         
          

      function prepareData(){
      const content =textInput?.current?.value
      const image =imageInput?.current?.files?.[0]
      const formData=new FormData
      if(content){
        formData.append("content" , content)
      }
      if(image){
        formData.append("image",image)
      }
      return formData
    }
    

   const updateComment=()=>{
  return axiosInstance.put(`/posts/${post?.id}/comments/${comment._id}`,prepareData())
}
   
     const {mutate:updating} = useMutation({
      mutationFn:updateComment,
      onSuccess: () => {
         queryClient.invalidateQueries( {queryKey:["AllComments"]})
                 queryClient.invalidateQueries( {queryKey:["AllPosts"]})
                 queryClient.invalidateQueries( {queryKey:["Details"]})
                 queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
                  queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
        toast.success("Comment Updated Successfully", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })
              setIsUploaded(null)
               
        
      },
      onError: () => {
        toast.error("comment Failed To Update", {
                  position: "top-right", autoClose: 2000, closeOnClick: true
                })
                 setIsUploaded(null)
      }
    });
    
    
    
     const handleImagePreview=(e:React.ChangeEvent<HTMLInputElement>)=>{
     const image= e?.target?.files?.[0]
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
       
    //  delete comment//////////
    const deleteComment=()=>{
  return axiosInstance.delete(
    `/posts/${post?.id}/comments/${comment?._id}`
  );
};

    
     const {mutate:deleting} = useMutation({
      mutationFn:deleteComment,
      onSuccess: () => {
         queryClient.invalidateQueries( {queryKey:["AllComments"]})
                 queryClient.invalidateQueries( {queryKey:["AllPosts"]})
                 queryClient.invalidateQueries( {queryKey:["Details"]})
                 queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
                  queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
        toast.success("Comment Deleted Successfully", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })
   
               
        
      },
      onError: () => {
        toast.error("comment Failed To Delete", {
                  position: "top-right", autoClose: 2000, closeOnClick: true
                })
                
      }
    });
// get comment replies//////////
 const getCommentReply=()=>{
  return axiosInstance.get
  (`/posts/${post?.id}/comments/${comment?._id}/replies?page=1&limit=10`);
};


const {data}= useQuery({
  queryKey:["CommentReply",post?.id, comment?._id],
  queryFn:getCommentReply,
  select:(data)=>data?.data?.data?.replies,
  enabled:showReply
})




// create Reply//////////
const createReplyComment=()=>{
  return axiosInstance.post(`/posts/${post?.id}/comments/${comment?._id}/replies`,prepareData())
}
const{mutate:createReply}=useMutation({
  mutationFn:createReplyComment,
  onSuccess: () => {
                queryClient.invalidateQueries( {queryKey:["AllComments"]})
                 queryClient.invalidateQueries( {queryKey:["CommentReply"]})
                  queryClient.invalidateQueries( {queryKey:["AllPosts"]})
                 queryClient.invalidateQueries( {queryKey:["Details"]})
                 queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
                  queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
        toast.success("Reply Comment  Successfully", {
                position: "top-right", autoClose: 2000, closeOnClick: true
              })
   
               
        
      },
      onError: () => {
        toast.error("Fail to Reply Comment", {
                  position: "top-right", autoClose: 2000, closeOnClick: true
                })
                
      }

})
// likeandunlikecomment///////
  const getLikeAndUnLikeComment=()=>{
    return axiosInstance.put(`/posts/${post?.id}/comments/${comment?._id}/like`)
  }


const {mutate:likeAndUnLikeComment}=useMutation({
  mutationFn:getLikeAndUnLikeComment,
   onSuccess: () => {
                   queryClient.invalidateQueries( {queryKey:["AllPosts"]})
                    queryClient.invalidateQueries( {queryKey:["Details"]})
                    queryClient.invalidateQueries( {queryKey:["getMyProfile"]})
                      queryClient.invalidateQueries( {queryKey:["getMyPosts"]})
                      queryClient.invalidateQueries( {queryKey:["CommentReply",post?.id, comment?._id]})
                      
         if(liked){
           toast.success("unlike Comment", {
                  position: "top-right", autoClose: 2000, closeOnClick: true
                })}
                else{
                  toast.success("like Comment", {
                  position: "top-right", autoClose: 2000, closeOnClick: true
                })
                }
         }
  

})



return (
  <>
    <div className="topcomment p-3 sm:p-4">

      <div className="p-4 sm:p-5 bg-linear-to-br from-[#F1E7F7]/80 to-white border border-[#EADCF3] rounded-3xl shadow-sm">

        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-4">

          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#A56BC5] shadow-[0_0_8px_#C17BCB]" />

            <span className="uppercase text-[11px] tracking-widest text-[#76518F] font-extrabold">
              {isTopComment ? "Top Comment" : "Comment"}
            </span>
          </div>

          {/* Dropdown */}
 <>
{(myId === comment?.commentCreator?._id ||
  myId === post?.user?._id) && (
  <>
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          aria-label="Comment menu"
          variant="secondary"
          className="min-w-10! w-10! h-10! p-0! rounded-xl bg-white border border-[#EADCF3] shadow-sm hover:bg-[#F1E7F7] hover:border-[#D995C7] hover:shadow-md transition-all duration-300"
        >
          <HiOutlineDotsHorizontal className="text-xl text-[#76518F]" />
        </Button>
      </Dropdown.Trigger>

      <Dropdown.Popover placement="bottom end">
        <Dropdown.Menu>

          {myId === comment?.commentCreator?._id && (
            <Dropdown.Item
              onClick={() => setIsOpen(true)}
              id="update-comment"
              textValue="Update Comment"
            >
              <CiEdit className="size-5 text-[#A56BC5]" />
              <Label>Update Comment</Label>
            </Dropdown.Item>
          )}

          {(myId === comment?.commentCreator?._id ||
            myId === post?.user?._id) && (
            <Dropdown.Item
              onClick={() => deleting()}
              id="delete-comment"
              textValue="Delete Comment"
              variant="danger"
            >
              <FaRegTrashCan className="size-4 shrink-0 text-danger" />
              <Label>Delete Comment</Label>
            </Dropdown.Item>
          )}

        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>

    {myId === comment?.commentCreator?._id && (
      <ModalComponent
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        isUploaded={isUploaded}
        textInput={textInput}
        imageInput={imageInput}
        handleRemoveImage={handleRemoveImage}
        mutate={updating}
        handleImagePreview={handleImagePreview}
        buttonText="Update Comment"
        buttonType="Update Comment"
        placeholderText="Update Your Comment"
        body={comment?.content}
      />
    )}
  </>
)}
</>

        </div>

        {/* Comment Content */}
     <div className="commentdetails flex items-start gap-3 p-3 sm:p-4 bg-white rounded-2xl border border-[#EADCF3] shadow-sm hover:shadow-md hover:border-[#D995C7] transition-all duration-300">

  {/* Profile Photo */}
  <figure className="size-10 sm:size-12 shrink-0 rounded-full overflow-hidden ring-2 ring-[#F1E7F7] ring-offset-2 ring-offset-white">
    <img
      src={comment?.commentCreator?.photo}
      alt={comment?.commentCreator?.name}
      className="w-full h-full object-cover"
    />
  </figure>

  <div className="flex-1 min-w-0">

    {/* Comment Content */}
    <div className="bg-[#F1E7F7]/70 rounded-2xl px-4 py-3 border border-[#EADCF3]/80">

      <h5 className="text-sm sm:text-base font-bold text-[#76518F] mb-2">
        {comment?.commentCreator?.name}
      </h5>

      <p className="text-sm text-[#6F6475] leading-7 wrap-break-words whitespace-pre-wrap">
        {comment?.content}
      </p>

      {comment?.image && (
        <img
          src={comment?.image}
          alt={comment?.content}
          className="mt-3 max-h-72 w-full object-cover rounded-xl border border-[#EADCF3] shadow-sm"
        />
      )}

    </div>

    {/* Comment Actions */}
<div className="flex items-center gap-5 mt-2 px-2 flex-wrap">

  <button
    onClick={() => setShowReply(true)}
    type="button"
    className="text-xs font-bold cursor-pointer text-[#965DB5] hover:text-[#76518F] hover:underline transition-colors duration-200"
  >
    Reply {data?.length > 0 && data.length}
  </button>

  <button
    onClick={() => setIsOpenReply(true)}
    type="button"
    className="text-xs cursor-pointer font-semibold text-[#A56BC5] hover:text-[#76518F] transition-colors duration-200"
  >
    <i className="fa-solid fa-reply me-1"></i>
    Reply To
  </button>

<button
  onClick={() => likeAndUnLikeComment()}
  type="button"
  className={`flex items-center cursor-pointer gap-1.5 text-xs font-semibold transition-colors duration-200 ${
    liked
      ? "text-[#A56BC5]"
      : "text-[#B5AAB9] hover:text-[#965DB5]"
  }`}
>
  {liked ? (
    <FaThumbsUp className="text-sm" />
  ) : (
    <FaRegThumbsUp className="text-sm" />
  )}
  {liked ? "Unlike" : "Like"}
</button>

{showReply && postDetails && (
  <div className="mt-4 ms-5 border-s-2 border-[#D995C7] ps-4 space-y-3">

    {data?.length > 0 ? (
      data.map((reply: ReplyType) => (
        <div
          key={reply._id}
          className="rounded-xl bg-[#F1E7F7]/70 border border-[#EADCF3] p-3"
        >
          <div className="flex items-center gap-2 mb-2">
            <img
              src={reply?.commentCreator?.photo}
              alt={reply?.commentCreator?.name}
              className="size-8 rounded-full object-cover"
            />

            <span className="text-sm font-bold text-[#76518F]">
              {reply?.commentCreator?.name}
            </span>
          </div>

          <p className="text-sm text-[#6F6475]">
            {reply?.content}
          </p>
          {reply?.image && (
  <img
    src={reply.image}
    alt={reply.content}
    className="mt-3 w-full max-h-72 object-cover rounded-xl border border-[#EADCF3]"
  />
)}
        </div>
      ))
    ) : (
      <p className="text-xs text-[#B5AAB9]">
        No replies yet.
      </p>
    )}

  </div>
)}

<ModalComponent
  isOpen={isOpenReply}
  setIsOpen={setIsOpenReply}
  isUploaded={isUploaded}
  textInput={textInput}
  imageInput={imageInput}
  handleRemoveImage={handleRemoveImage}
  mutate={createReply}
  handleImagePreview={handleImagePreview}
  buttonText="Reply Comment"
  buttonType="Reply Comment"
  placeholderText="Reply Comment"
  replyTo={comment?.commentCreator?.name}
  post={post}
/>
    </div>

  </div>

</div>

        {/* View All Comments */}
        {postDetails && !showComments && (
          <button
            onClick={() => setShowComments?.(true)}
            className="mt-4 cursor-pointer flex items-center gap-2 text-sm text-[#A56BC5] font-bold hover:text-[#76518F] hover:underline underline-offset-4 transition-all duration-300"
          >
            View all comments
          </button>
        )}

      </div>
      </div>

  </>
)
}