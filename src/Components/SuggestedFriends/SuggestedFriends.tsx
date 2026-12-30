
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../Axios/AxiosInstance";
import SuggestedCard from "../SuggestedCard/SuggestedCard";
import { useState } from "react";
import { FaChevronDown, FaUserGroup } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import type { SuggestionType } from "../../Types/SuggestedFriends.Type";



export default function SuggestedFriends() {
  const [isOpen, setIsOpen] = useState(false);

  const getFriends = () => {
    return axiosInstance.get(`/users/suggestions?limit=5`);
  };

  const { data } = useQuery({
    queryKey: ["AllFreinds"],
    queryFn: getFriends,
    select: (data) => data?.data?.data?.suggestions,
  });

  return (

    <div className="w-full sm:w-[80%] md:w-[70%] lg:w-full mx-auto  bg-white rounded-3xl border border-[#EADCF3] shadow-sm p-4 sm:p-5 ">

      {/* Header */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <FaUserGroup className="text-[#A56BC5] text-xl" />

          <h2 className="text-base sm:text-lg font-bold text-[#76518F]">
            Suggested Friends
          </h2>

          <span className="size-7 rounded-full bg-[#F1E7F7] text-[#965DB5] flex items-center justify-center text-xs font-bold">
            {data?.length}
          </span>
        </div>

        <FaChevronDown
          className={`text-[#A56BC5] transition-transform cursor-pointer duration-300 lg:hidden ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Friends Content */}
      <div className={`${isOpen ? "block" : "hidden"} lg:block`}>

        {/* Search */}
        <div className="relative my-5">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B5AAB9]" />

          <input
            type="text"
            placeholder="Search friends..."
            className="w-full bg-[#FAF7FC] border border-[#EADCF3] rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-[#C17BCB] transition"
          />
        </div>

        {/* Friends */}
        <div className="flex flex-col gap-3">
          {data?.map((friend:SuggestionType) => (
            <SuggestedCard
              key={friend._id}
              friend={friend}
            />
          ))}
        </div>

        {/* See More */}
        <button
          type="button"
          className="w-full mt-4 py-2.5 rounded-xl text-sm font-medium text-[#965DB5] hover:bg-[#F1E7F7] transition"
        >
          See More
        </button>

      </div>
    </div>
  );
}
