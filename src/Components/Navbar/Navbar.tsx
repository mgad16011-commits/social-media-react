
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../Context/UserContext";
import axiosInstance from "../../Axios/AxiosInstance";
import { useQuery } from "@tanstack/react-query";
import { NavLink } from "react-router-dom";
import { HiOutlineHome, HiOutlineUser } from "react-icons/hi2";
import { HiOutlineBell } from "react-icons/hi";



export default function Navbar() {
  const{userToken , setUserToken} =useContext(UserContext)
 const navigate =useNavigate()


 const signOut=()=>{
  navigate("/login")
  localStorage.removeItem("token")
  setUserToken(null)
 }


//  profileeeeeeee//////
const getMyProfile = () => {
  return axiosInstance.get("/users/profile-data");
};

const { data: profileData } = useQuery({
  queryKey: ["getMyProfile"],
  queryFn: getMyProfile,
  select: (data) => data?.data?.data?.user,
});
console.log("profile" ,profileData );


  // notification count////
  const getUnreadNotifications=()=>{
    return axiosInstance.get(`/notifications/unread-count`)
}
const {data:notification}=useQuery({
    queryKey:["unReadAllNotification", profileData?._id],
    queryFn:getUnreadNotifications,
    select:(data)=>data?.data?.data?.unreadCount
})

console.log("notificationnnn" , notification);




return (
  <div className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-violet-100/80 shadow-[0_3px_20px_rgba(124,58,237,0.05)]">
    <div className="max-w-375 mx-auto min-h-17 sm:min-h-18 px-2.5 sm:px-6 lg:px-12 flex items-center justify-between gap-1.5 sm:gap-4">

      {/* Logo */}
      <div className="shrink-0 min-w-0">
        <Link
          to="/"
          className="brand-script text-[19px] sm:text-[28px] lg:text-[32px] leading-none tracking-wide whitespace-nowrap bg-linear-to-r from-[#7E22CE] via-[#C026D3] to-[#F472B6] bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-300"
        >
          Social App
        </Link>
      </div>

      {/* Navigation */}
      {userToken !== null && (
        <nav
          aria-label="Primary"
          className="flex items-center gap-0.5 sm:gap-2 md:gap-3 min-w-0"
        >

          {/* Home */}
          <NavLink to="/" end aria-label="Home" className="group shrink-0">
            {({ isActive }) => (
              <div
                className={`relative flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 px-2 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-linear-to-r from-violet-50 to-pink-50/70"
                    : "hover:bg-violet-50/60"
                }`}
              >
                <HiOutlineHome
                  className={`text-[19px] sm:text-[22px] md:text-[23px] transition-all duration-300 ${
                    isActive
                      ? "text-[#A026D2]"
                      : "text-slate-400 group-hover:text-[#C026D3]"
                  }`}
                />

                <span
                  className={`brand-script text-[11px] sm:text-[17px] md:text-[19px] leading-tight whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "bg-linear-to-r from-[#7E22CE] via-[#C026D3] to-[#F472B6] bg-clip-text text-transparent"
                      : "text-slate-400 group-hover:text-[#C026D3]"
                  }`}
                >
                  Home
                </span>

                <span
                  className={`absolute bottom-0 h-[2.5px] rounded-full bg-linear-to-r from-[#7E22CE] via-[#C026D3] to-[#F472B6] transition-all duration-300 ${
                    isActive ? "w-5 sm:w-7 opacity-100" : "w-0 opacity-0"
                  }`}
                />
              </div>
            )}
          </NavLink>

          {/* Profile */}
          <NavLink to="/profile" aria-label="Profile" className="group shrink-0">
            {({ isActive }) => (
              <div
                className={`relative flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 px-2 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-linear-to-r from-violet-50 to-pink-50/70"
                    : "hover:bg-violet-50/60"
                }`}
              >
                <HiOutlineUser
                  className={`text-[19px] sm:text-[22px] md:text-[23px] transition-all duration-300 ${
                    isActive
                      ? "text-[#A026D2]"
                      : "text-slate-400 group-hover:text-[#C026D3]"
                  }`}
                />

                <span
                  className={`brand-script text-[11px] sm:text-[17px] md:text-[19px] leading-tight whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "bg-linear-to-r from-[#7E22CE] via-[#C026D3] to-[#F472B6] bg-clip-text text-transparent"
                      : "text-slate-400 group-hover:text-[#C026D3]"
                  }`}
                >
                  Profile
                </span>

                <span
                  className={`absolute bottom-0 h-[2.5px] rounded-full bg-linear-to-r from-[#7E22CE] via-[#C026D3] to-[#F472B6] transition-all duration-300 ${
                    isActive ? "w-5 sm:w-7 opacity-100" : "w-0 opacity-0"
                  }`}
                />
              </div>
            )}
          </NavLink>

          {/* Notifications */}
          <NavLink to="/notifications" aria-label="Notifications" className="group shrink-0">
            {({ isActive }) => (
              <div
                className={`relative flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 px-2 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-linear-to-r from-violet-50 to-pink-50/70"
                    : "hover:bg-violet-50/60"
                }`}
              >
                {/* Notification Icon */}
                <div className="relative">
                  <HiOutlineBell
                    className={`text-[19px] sm:text-[22px] md:text-[23px] transition-all duration-300 ${
                      isActive
                        ? "text-[#A026D2]"
                        : "text-slate-400 group-hover:text-[#C026D3]"
                    }`}
                  />

                  {/* Notification Count */}
                  {notification > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-4.25 h-4.25 px-1 flex items-center justify-center rounded-full bg-[#A026D2] text-white text-[10px] font-bold shadow-md shadow-purple-300/50 border-2 border-white">
                      {notification}
                    </span>
                  )}
                </div>

                <span
                  className={`brand-script text-[11px] sm:text-[17px] md:text-[19px] leading-tight whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "bg-linear-to-r from-[#7E22CE] via-[#C026D3] to-[#F472B6] bg-clip-text text-transparent"
                      : "text-slate-400 group-hover:text-[#C026D3]"
                  }`}
                >
                  Notifications
                </span>

                <span
                  className={`absolute bottom-0 h-[2.5px] rounded-full bg-linear-to-r from-[#7E22CE] via-[#C026D3] to-[#F472B6] transition-all duration-300 ${
                    isActive ? "w-5 sm:w-7 opacity-100" : "w-0 opacity-0"
                  }`}
                />
              </div>
            )}
          </NavLink>

        </nav>
      )}

      {/* Account */}
      <div className="shrink-0 flex justify-end items-center">

        {userToken !== null ? (
          <div className="dropdown dropdown-end">

            <div
              tabIndex={0}
              role="button"
              className="flex items-center gap-2 p-0.5 sm:p-1 sm:pl-2 sm:pr-3 rounded-full border border-violet-100 hover:border-violet-300 hover:bg-violet-50/60 transition-all duration-300 cursor-pointer"
            >
              <img
                alt="Profile"
                src={
                  profileData?.photo ||
                  "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                }
                className="size-8 sm:size-10 rounded-full object-cover border-2 border-white ring-2 ring-violet-200 shrink-0"
              />

              <span className="hidden lg:block text-sm font-semibold text-slate-600">
                {profileData?.name}
              </span>
            </div>

            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content mt-3 z-60 p-2 shadow-xl bg-white border border-violet-100 rounded-2xl w-48"
            >
              <li>
                <Link
                  to="/changePassword"
                  className="rounded-xl py-2.5 text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                >
                  Change Password
                </Link>
              </li>

              <li>
                <span
                  onClick={() => signOut()}
                  className="rounded-xl py-2.5 text-rose-500 hover:bg-rose-50 cursor-pointer"
                >
                  Logout
                </span>
              </li>
            </ul>

          </div>
        ) : (
          <ul className="flex items-center gap-2 sm:gap-4 shrink-0">
          <li>
  <NavLink
    to="/register"
    className={({ isActive }) =>
      `text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
        isActive
          ? "text-fuchsia-600"
          : "text-violet-700 hover:text-fuchsia-600"
      }`
    }
  >
    Register
  </NavLink>
</li>

<li>
  <NavLink
    to="/login"
    className={({ isActive }) =>
      `px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
        isActive
          ? "bg-linear-to-r from-fuchsia-600 to-violet-600 text-white shadow-lg shadow-fuchsia-200"
          : "bg-linear-to-r from-violet-600 to-fuchsia-500 text-white shadow-md shadow-violet-200/60 hover:shadow-lg hover:scale-[1.03]"
      }`
    }
  >
    Login
  </NavLink>
</li>
          </ul>
        )}

      </div>

    </div>
  </div>
);


}

