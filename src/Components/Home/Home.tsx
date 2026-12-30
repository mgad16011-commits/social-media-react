
import axiosInstance from "../../Axios/AxiosInstance"
import type { PostType } from "../../Types/Post.Type";
import CardPost from "../CardPost/CardPost";
import Loading from "../Loading/Loading";
import { useQuery } from "@tanstack/react-query";
import PostCreation from "../PostCreation/PostCreation";
import SuggestedFriends from "../SuggestedFriends/SuggestedFriends";


export default function Home() {
    

const getAllPosts=()=>{
  return axiosInstance.get("/posts")
}


const{data , isLoading , isError , error}   = useQuery({
    queryKey:["AllPosts"],
    queryFn:getAllPosts,
    select:(data)=>data?.data?.data?.posts
 
  })

console.log(data);
const getMyProfile = () => {
  return axiosInstance.get("/users/profile-data");
};

const { data: profileData } = useQuery({
  queryKey: ["getMyProfile"],
  queryFn: getMyProfile,
  select: (data) => data?.data?.data?.user,
});


if(isLoading){
  return <Loading/>
}


if(isError){
  return <div className="py-4">
    <h1 className="flex justify-center w-[40%] bg-red-200 mx-auto text-4xl rounded-3xl text-white p-5 mt-10">{error.message}</h1>
  </div>
}



  return (
   <>
  <title>Home</title>
<div className="min-h-screen bg-[#F6F3FC] pt-6 sm:pt-8 px-3 sm:px-5 lg:px-8">

  <div className="max-w-287 mx-auto">

    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-4 lg:gap-8 items-start">

      {/* Suggested Friends */}
      <aside className="w-full min-w-0 order-1 lg:order-2 lg:sticky lg:top-24  ">
        <SuggestedFriends />
      </aside>

      {/* Posts */}
      <main className="w-full md-[80%] min-w-0 order-2 lg:order-1">

        <PostCreation photo={profileData?.photo} />

        <div className="flex flex-col gap-4">
          {data?.map((post: PostType) => (
            <CardPost
              post={post}
              key={post.id}
              isTopComment={true}
            />
          ))}
        </div>

      </main>

    </div>

  </div>
</div>
</>
   
  )
}
