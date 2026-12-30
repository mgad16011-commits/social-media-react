
import { FaUserPlus, FaUsers } from "react-icons/fa";
import type { SuggestionType } from "../../Types/SuggestedFriends.Type";
import { Link } from "react-router-dom";
import axiosInstance from "../../Axios/AxiosInstance";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useContext } from "react";
import { UserContext } from "../../Context/UserContext";
import { FaSpinner } from "react-icons/fa6";


export default function SuggestedCard({ friend }:{friend:SuggestionType}) {
        const queryClient= useQueryClient()
         const{myId}=useContext(UserContext)
 
    // follow and unfolloww////////

  const getFollowAndUnFollowFriend =()=>{
   return axiosInstance.put(`/users/${friend?._id}/follow`)
  }

   const { mutate, data, isPending } = useMutation({
  mutationFn: getFollowAndUnFollowFriend,

  onSuccess: (response) => {
    queryClient.invalidateQueries({ queryKey: ["AllPosts"] });
    queryClient.invalidateQueries({ queryKey: ["getMyProfile"] });
    queryClient.invalidateQueries({ queryKey: ["AllFreinds"] });

    if (response?.data?.data?.following) {
      toast.success("You are now following this user!", {
        position: "top-right",
        autoClose: 2000,
        closeOnClick: true,
      });
    } else {
      toast.success("You unfollowed this user!", {
        position: "top-right",
        autoClose: 2000,
        closeOnClick: true,
      });
    }
  },

  onError: () => {
    toast.error("Failed to follow this user. Please try again.", {
      position: "top-right",
      autoClose: 2000,
      closeOnClick: true,
    });
  },
});
        
        

 return (
    <Link to={`/userProfile/${friend?._id}`} className="group flex flex-col gap-3 p-3 sm:p-4 rounded-2xl border border-[#EADCF3] bg-white hover:bg-[#FAF3FC] hover:border-[#D995C7] transition-all duration-300">

      {/* User Info */}
      <div className="flex items-center gap-3 min-w-0">

        <img
          src={friend?.photo}
          alt={friend?.name}
          className="size-11 sm:size-12 rounded-full object-cover border-2 border-[#EADCF3] shrink-0"
        />

        <div className="min-w-0 flex-1">
          <Link to={`/userProfile/${friend?._id}`}className="text-sm font-bold text-[#76518F] truncate group-hover:text-[#A56BC5] transition-colors">
            {friend?.name}
          </Link>

          <p className="text-xs text-[#B5AAB9] truncate mt-0.5">
            @{friend?.username}
          </p>
        </div>

      </div>

      {/* Mutual Followers */}
      <div className="flex items-center gap-2 text-xs text-[#8E8294]">
        <FaUsers className="text-[#C17BCB]" />
        <span>
          {friend?.mutualFollowersCount} mutual followers
        </span>
             <FaUsers className="text-[#C17BCB]" />
        <span>
          {friend?.followersCount}followers
        </span>
      </div>

      {/* Follow Button */}


      {myId !== friend?._id && <button
        type="button"
        disabled={isPending}
        onClick={()=>mutate()}
        className="w-full cursor-pointer flex items-center justify-center gap-2 py-2  disabled:cursor-not-allowed disabled:opacity-70  rounded-xl bg-[#F1E7F7] text-[#965DB5] hover:bg-linear-to-r hover:from-[#A56BC5] hover:via-[#C17BCB] hover:to-[#D995C7] hover:text-white text-xs sm:text-sm font-bold transition-all duration-200"
      >
        {isPending && <FaSpinner className="text-xl animate-spin" /> }

        <FaUserPlus />
          {data?.data?.data?.following ? "Following" : "Follow"}
      </button>}


    </Link>
  );
}
