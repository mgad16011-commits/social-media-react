
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../../Axios/AxiosInstance";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { MdOutlinePostAdd } from "react-icons/md";
import type { ProfileType } from "../../Types/Profile.Type";
import type { PostType } from "../../Types/Post.Type";
import CardPost from "../CardPost/CardPost";
import { FaArrowLeft } from "react-icons/fa";
import { useContext } from "react";
import { UserContext } from "../../Context/UserContext";
import { toast } from "react-toastify";
import { FaSpinner, FaUserPlus } from "react-icons/fa6";

export default function UserProfile() {
  const { _id } = useParams();
  const { myId } = useContext(UserContext);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const getUserProfile = () => {
    return axiosInstance.get(`/users/${_id}/profile`);
  };

  const { data } = useQuery({
    queryKey: ["getUserProfile", _id],
    queryFn: getUserProfile,
    select: (data): ProfileType => data?.data?.data?.user,
  });

  console.log("profile", data);

  const getMyPosts = () => {
    return axiosInstance.get(`/users/${_id}/posts`);
  };

  const { data: posts } = useQuery({
    queryKey: ["getMyPosts", _id],
    queryFn: getMyPosts,
    select: (data): PostType[] => data?.data?.data?.posts,
  });

  console.log("mypostssss", posts);

  // Follow and Unfollow

  const getFollowAndUnFollowFriend = () => {
    return axiosInstance.put(`/users/${data?._id}/follow`);
  };

  const { mutate, data: Following , isPending} = useMutation({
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
    <div className="min-h-screen bg-[#FAF7FC] px-3 sm:px-6 lg:px-12 py-6">

      {/* Back Button */}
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
          hover:bg-linear-to-r hover:from-[#A66BC5] hover:via-[#C17BCB] hover:to-[#E69BC8]
          hover:text-white hover:border-transparent hover:shadow-lg hover:shadow-[#C69BE8]/20
          active:scale-[0.98]
          mt-10 sm:mt-12 md:mt-14 lg:mt-16
          ms-1 sm:ms-3 md:ms-6 lg:ms-10
        "
      >
        <FaArrowLeft />
        <span>Back</span>
      </button>

      <div className="max-w-7xl mx-auto">

        {/* Profile Header */}
        <div className="rounded-3xl overflow-hidden shadow-sm bg-white border border-[#F0E8F6]">

          {/* Cover */}
          <div className="relative h-48 sm:h-60 md:h-72 overflow-hidden bg-linear-to-r from-[#76518F] via-[#A56BC5] to-[#D995C7]">

            <div className="absolute w-112.5 h-112.5 rounded-full bg-[#E6B8E8]/20 blur-3xl -top-60 right-10" />

            <div className="absolute w-100 h-100 rounded-full bg-[#F4C6DF]/20 blur-3xl -bottom-64 left-20" />

            <div className="absolute inset-0 bg-linear-to-t from-[#76518F]/30 to-transparent" />

          </div>

          {/* Profile Info */}
          <div className="relative px-5 sm:px-8 lg:px-10 pb-7">

            <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-6">

              {/* Avatar */}
              <div className="flex justify-center md:justify-start shrink-0 -mt-12 sm:-mt-14 md:-mt-16">

                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-[5px] border-white shadow-xl overflow-hidden bg-[#F3EAF8]">

                  <img
                    src={data?.photo}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />

                </div>

              </div>

              {/* Name */}
              <div className="flex-1 min-w-0 text-center md:text-left md:pb-3">

                <h2 className="text-xl sm:text-2xl font-bold text-[#76518F]">
                  {data?.name}
                </h2>

                <p className="text-[#A56BC5] font-medium text-sm sm:text-base mt-1">
                  @{data?.username}
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  Welcome to my profile
                </p>

              </div>

              {/* Follow Button */}
              <div className="flex justify-center md:justify-end md:pb-3">

                {myId !== data?._id && (
                  <button
                    disabled={isPending}
                    type="button"
                    onClick={() => mutate()}
                    className="w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 p-3 flex items-center justify-center gap-2 py-2 rounded-xl bg-[#F1E7F7] text-[#965DB5] hover:bg-linear-to-r hover:from-[#A66BC5] hover:to-[#D995C7] hover:text-white text-xs sm:text-sm font-bold transition-all duration-200"
                  >
                    {isPending && <FaSpinner className="text-xl animate-spin" />}
                    <FaUserPlus />
                    {Following?.data?.data?.following
                      ? "Following"
                      : "Follow"}
                  </button>
                )}

              </div>

            </div>

          </div>

        </div>

        {/* Posts Section */}
        <div className="mt-10">

          <div className="flex items-center gap-3 mb-6 px-2">

            <div className="w-full bg-transparent">

              {posts && posts.length > 0 ? (

                <div className="flex flex-col gap-6 bg-transparent">
                  {posts.map((post: PostType) => (
                    <CardPost
                      post={post}
                      key={post.id}
                      width={true}
                      isTopComment={true}
                    />
                  ))}
                </div>

              ) : (

                <div className="flex flex-col items-center justify-center text-center bg-white/70 backdrop-blur-sm border border-[#F0E8F6] rounded-3xl shadow-sm py-14 px-5">

                  <div className="w-20 h-20 rounded-full bg-linear-to-br from-[#F1E7F7] to-[#F9E8F2] flex items-center justify-center mb-5">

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

              )}

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

