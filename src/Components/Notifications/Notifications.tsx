import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "../../Axios/AxiosInstance"
import { HiOutlineBell, HiOutlineCheckCircle } from "react-icons/hi2"
import type { NotificationType } from "../../Types/Notification.Type"
import NotificationCard from "../NotificationCard/NotificationCard"
import { toast } from "react-toastify"


export default function Notifications() {
  const queryClient= useQueryClient()


// profilee///

const getAllNotifications=()=>{
 return axiosInstance.get(`/notifications?unread=false&page=1&limit=10`)
}
const {data} = useQuery({
    queryKey:["AllNotifications"],
    queryFn: getAllNotifications,
    select:(data):NotificationType[]=>data?.data?.data?.notifications

})
console.log("alllnotifications" , data);


  const getUnreadNotifications=()=>{
    return axiosInstance.get(`/notifications/unread-count`)
}
const {data:notification}=useQuery({
    queryKey:["unReadAllNotification"],
    queryFn:getUnreadNotifications,
    select:(data)=>data?.data?.data?.unreadCount
})

const getAllMarkARead=()=>{
    return axiosInstance.patch(`/notifications/read-all`)
}

const{mutate , data:AllRead}=useMutation({
    mutationFn: getAllMarkARead,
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
console.log("all marhk", AllRead);


 
    
  return (
    <>
    <title>Notification</title>
    <div className="min-h-screen bg-[#FAF7FC] pt-24 pb-10 px-3 sm:px-6">

      <div className="max-w-5xl mx-auto">

        {/* Main Container */}
        <div className="bg-white border border-[#EADCF3] rounded-3xl shadow-[0_8px_35px_rgba(124,58,237,0.06)] overflow-hidden">

          {/* Header */}
          <div className="p-5 sm:p-7 border-b border-[#F0E6F5]">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

              {/* Title */}
              <div>

                <div className="flex items-center gap-3 mb-2">

                  <div className="size-11 rounded-2xl bg-linear-to-br from-[#F1E7F7] to-[#FCE7F3] flex items-center justify-center">
                    <HiOutlineBell className="text-2xl text-[#A026D2]" />
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-bold text-[#54266F]">
                    Notifications
                  </h1>

                </div>

                <p className="text-sm text-[#A18BAE] ml-1">
                  Stay updated with your latest activities and interactions.
                </p>

              </div>

              {/* Mark All As Read */}
              <button
              onClick={()=>mutate()}
              disabled={notification === 0}
                type="button"
                className="w-fit cursor-pointer flex items-center disabled:opacity-70 disabled:cursor-not-allowed justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F6EFFA] border border-[#EADCF3] text-[#965DB5] text-sm font-semibold hover:bg-[#EEDDF6] hover:text-[#762FA1] transition-all duration-300"
              >
                <HiOutlineCheckCircle className="text-lg" />
                Mark all as read
              </button>

            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 mt-7">

              <button
                type="button"
                className="px-5 py-2 rounded-full bg-linear-to-r from-[#8B36BD] to-[#C026D3] text-white text-sm font-semibold shadow-md shadow-purple-200/50"
              >
                All
              </button>

              <button
                type="button"
                className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#F6F0FA] text-[#967BA8] text-sm font-semibold hover:bg-[#EDE0F5] transition-all duration-300"
              >
                Unread

                <span className="min-w-5 h-5 px-1 rounded-full bg-[#EADCF3] text-[#965DB5] text-xs flex items-center justify-center">
                  {notification}
                </span>

              </button>

            </div>

          </div>

          {/* Notifications List */}
          <div className="p-3 sm:p-5 space-y-3">

       {(data?.length ?? 0) > 0 ?  (
  data?.map((notification) => (
    <NotificationCard key={notification._id} data={notification} />
  ))
) : (
<div className="flex flex-col items-center justify-center py-16 sm:py-24 px-4 text-center">

  <div className="relative mb-6">
    <div className="absolute inset-0 bg-purple-200/40 blur-2xl rounded-full scale-150" />

    <div className="relative size-24 sm:size-28 rounded-[2rem] bg-linear-to-br from-[#F8F1FC] to-[#F0E4F8] border border-[#EADCF3] flex items-center justify-center shadow-[0_8px_30px_rgba(124,58,237,0.08)]">
      <HiOutlineBell className="text-5xl sm:text-6xl text-[#A026D2]" />
      <span className="absolute top-5 right-5 size-3 rounded-full bg-[#C026D3] border-2 border-white" />
    </div>
  </div>

  <h3 className="text-xl sm:text-2xl font-bold text-[#54266F] mb-2">
    No Notifications Yet
  </h3>

  <p className="text-sm sm:text-base text-[#A18BAF] max-w-xs leading-6">
    You're all caught up! When someone interacts with you, you'll see it here.
  </p>

  <div className="mt-6 w-12 h-1 rounded-full bg-linear-to-r from-[#A026D2] to-[#D8A4E8]" />

</div>
)}

          </div>

        </div>

      </div>

    </div>
  </>
);
    
}
