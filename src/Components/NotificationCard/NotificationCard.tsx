import {
  HiOutlineHeart,
  HiOutlineUserAdd,
  HiOutlineChat,
  HiOutlineShare,
} from "react-icons/hi";
import relativeTime from 'dayjs/plugin/relativeTime'

import type { NotificationType } from "../../Types/Notification.Type";
import { HiOutlineBell } from "react-icons/hi2";
import dayjs from "dayjs";
import axiosInstance from "../../Axios/AxiosInstance";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";


interface NotificationCardType {
  data: NotificationType;
}

export default function NotificationCard({ data }:  NotificationCardType ) {
dayjs.extend(relativeTime);
const queryClient= useQueryClient()
  // Notification Type
  const getNotificationText = () => {
    switch (data.type) {
      case "follow_user":
        return "started following you";

      case "like_post":
        return "liked your post";

      case "comment_post":
        return "commented on your post";

      case "share_post":
        return "shared your post";

      default:
        return "interacted with you";
    }
  };

  // Notification Icon
  const getNotificationIcon = () => {
    switch (data.type) {
      case "follow_user":
        return <HiOutlineUserAdd className="text-lg" />;

      case "like_post":
        return <HiOutlineHeart className="text-lg" />;

      case "comment_post":
        return <HiOutlineChat className="text-lg" />;

      case "share_post":
        return <HiOutlineShare className="text-lg" />;

      default:
        return <HiOutlineBell className="text-lg" />;
    }
  };

//   Notification as read///////
const getNotificationAsRead=()=>{
    return axiosInstance.patch(`/notifications/${data?._id}/read`)
}
const{mutate , data:read}=useMutation({
    mutationFn:getNotificationAsRead,
     onSuccess:()=>{
                   queryClient.invalidateQueries( {queryKey:["unReadAllNotification"]})
                   queryClient.invalidateQueries( {queryKey:["AllNotifications"]})
          
                  toast.success("Notification read Successfully", {
                              position: "top-right", autoClose: 2000, closeOnClick: true
                             
                            })
    
                    },
                    onError: () => {
                      toast.error("Notification Failed To read", {
                                position: "top-right", autoClose: 2000, closeOnClick: true
                              })
                                
              }
             
})







return (
  <div className="group relative bg-linear-to-r from-[#F8F1FC] to-[#FDF5FB] border border-[#EADCF3] rounded-2xl p-4 sm:p-5 hover:border-[#D8B5E8] hover:shadow-[0_5px_20px_rgba(124,58,237,0.08)] transition-all duration-300">

    <div className="flex items-start gap-3 sm:gap-4">

      {/* Actor Image */}
      <div className="shrink-0">
        <img
          src={data.actor.photo}
          alt={data.actor.name}
          className="size-11 sm:size-12 rounded-full object-cover border-2 border-white ring-2 ring-[#EADCF3] shadow-sm"
        />
      </div>

      {/* Notification Content */}
      <div className="flex-1 min-w-0">

        {/* Name & Action */}
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">

          <Link to={`/userProfile/${data?.actor?._id}`} className="text-sm cursor-pointer sm:text-base font-bold text-[#54266F]">
            {data.actor.name}
          </Link>

          <span className="text-[15px] text-[#947DA3]">
            {getNotificationText()}
          </span>

        </div>

        {/* Entity Name */}
        {data.entity?.name && (
          <p className="text-sm text-[#856D96] mt-2 wrap-break-words">
            {data.entity.name}
          </p>
        )}

        {/* Bottom Actions */}
        <div className="flex items-center justify-between gap-3 mt-4">

          {/* Notification Type Icon */}
          <div className="flex items-center space-x-2">
             <div className="size-8 rounded-full bg-white border border-[#EADCF3] flex items-center justify-center text-[#B77BC7]">
            {getNotificationIcon()}
            
          </div>
          <div>
      <button
      onClick={()=>mutate()}
      type="button"
      className="text-xs cursor-pointer font-semibold text-[#A026D2] bg-white border border-[#EADCF3] px-3 py-1.5 rounded-lg hover:bg-[#A026D2] hover:text-white transition-all duration-200"
    >
     {read?.data?.data?.notification.isRead? "Read" :"Mark as read"}              
    </button>

          </div>
          </div>
         
      

          {/* Time */}
          <span className="text-xs font-medium text-[#B19DBD]">
            {dayjs(data?.createdAt).fromNow()}
          </span>
        

        </div>

      </div>

    </div>

  </div>
);
}