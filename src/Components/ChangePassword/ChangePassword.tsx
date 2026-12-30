
import { useForm } from "react-hook-form"
import z from "zod"
import { FaEyeSlash, FaSpinner } from "react-icons/fa";
import {  useState } from "react";
import { FaEye } from "react-icons/fa6";
import { zodResolver } from "@hookform/resolvers/zod";
import axiosInstance from "../../Axios/AxiosInstance";
import { toast } from "react-toastify";
import {  useMutation } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";




export default function ChangePassword() {
  
  const queryClient = useQueryClient()  


  
  const schema = z.object({
    password:z.string(),
    newPassword:z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "password must start with capital letter and...."),

  })

  type ChangePasswordValues = z.infer<typeof schema>

  const form = useForm<ChangePasswordValues>({
    defaultValues: {
       newPassword:"",
       password: ""
    },
    resolver: zodResolver(schema),
    mode: "all"
  })
  const { register, handleSubmit, formState, watch , reset} = form

  const changePassword =(values:{password:string , newPassword:string})=>{
    return axiosInstance.patch(`/users/change-password`, values ,{
        headers:{
        "Content-Type":"application/json",
    }})
    }
   
    
    const {mutate , isPending}=useMutation({
        mutationFn:changePassword,
         onSuccess: ()=> {
        queryClient.invalidateQueries( {queryKey:["AllPosts"]})
        reset()
                toast.success("Change Password Successfully", {
                        position: "top-right", autoClose: 2000, closeOnClick: true
                      })
                     
                   
         
              }
              
              ,
              onError: (error:any) => {
                toast.error("Password failed To Change", {
                          position: "top-right", autoClose: 2000, closeOnClick: true
                        })
                         console.log("ERROR DATA:", error.response?.data);
            console.log("ERROR MESSAGE:", error.response?.data?.message);
            console.log("STATUS:", error.response?.status);
         
              }
    })


  const handleChangePassword =async(values: ChangePasswordValues) => {
    console.log(values);

    mutate(values)
    
  }
    
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const passwordValue = watch("password")
  const newpasswordValue = watch("newPassword")


  type fieldConfigue = {
    name: keyof ChangePasswordValues,
    type?: string,
    placeholder: string,

  }

  const fields: fieldConfigue[] = [

    { name: "password", type: "password", placeholder: "Enter your Current password" },
    { name: "newPassword", type: "password", placeholder: "Enter your newPassword" },

  ]






 return (
  <>
    <div className="min-h-screen bg-linear-to-br from-[#F1E7F7] via-[#FAF7FC] to-[#FCF3F8] flex items-center justify-center py-10 px-4">

      <div className="bg-white/90 backdrop-blur-lg border border-[#EADCF3] w-full sm:w-[90%] md:w-[65%] lg:w-[50%] xl:w-[40%] mx-auto rounded-3xl shadow-[0_25px_70px_-15px_rgba(165,107,197,0.18)] p-6 sm:p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-1 text-xs font-semibold tracking-wider uppercase rounded-full bg-[#F1E7F7] text-[#76518F] mb-3">
            Welcome Back
          </span>

          <h1 className="text-4xl font-extrabold bg-linear-to-r from-[#76518F] via-[#A56BC5] to-[#D995C7] bg-clip-text text-transparent leading-normal pb-1 mb-1.5">
            Change your Password
          </h1>

          <p className="text-[#8E8294] text-sm">
            Join us today to my Social App.
          </p>

          <div className="w-20 h-1.5 bg-linear-to-r from-[#A56BC5] via-[#C17BCB] to-[#D995C7] rounded-full mx-auto mt-4"></div>
        </div>

        <form onSubmit={handleSubmit(handleChangePassword)} className="space-y-4">
          {fields.map((field) =>
            <div key={field.name} className="relative">
              <label className="block text-sm font-semibold text-[#76518F] mb-2">
                Your {field.name}
              </label>

              <input
                {...register(field.name)}
                type={
                  field.name === "password" && showPassword
                    ? "text"
                    : field.type &&
                      field.name === "newPassword" && showNewPassword
                      ? "text"
                      : field.type
                }
                className="w-full bg-[#FAF7FC] border border-[#EADCF3] rounded-xl px-4 py-3 text-sm text-gray-800 placeholder:text-[#B5AAB9] outline-none transition-all duration-200 hover:border-[#D995C7] focus:bg-white focus:border-[#A56BC5] focus:ring-4 focus:ring-[#C17BCB]/15"
                placeholder={field.placeholder}
              />

              {field.name === "password" && passwordValue ? (
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-11 inset-e-3.5 text-lg text-[#A56BC5] hover:text-[#76518F] cursor-pointer transition-colors"
                >
                  {showPassword ? <FaEye /> : <FaEyeSlash />}
                </span>
              ) : ""}

              {field.name === "newPassword" && newpasswordValue ? (
                <span
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute top-11 inset-e-3.5 text-lg text-[#A56BC5] hover:text-[#76518F] cursor-pointer transition-colors"
                >
                  {showNewPassword ? <FaEye /> : <FaEyeSlash />}
                </span>
              ) : ""}

              {formState.errors[field.name] && (
                <div role="alert" className="alert alert-error alert-soft mt-2">
                  <span className="font-semibold text-[15px]">
                    {formState.errors[field.name]?.message}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full disabled:cursor-not-allowed disabled:opacity-70 bg-linear-to-r from-[#A56BC5] via-[#C17BCB] to-[#D995C7] hover:from-[#965DB5] hover:via-[#A56BC5] hover:to-[#C17BCB] flex justify-center items-center cursor-pointer text-white font-bold py-3 rounded-xl mt-4 transition-all duration-300 hover:shadow-lg hover:shadow-[#A56BC5]/30 active:scale-[0.98]"
          >
            {isPending ? <FaSpinner className="text-xl animate-spin" /> : "Change Password"}
          </button>

        </form>
      </div>
    </div>
  </>
)
} 
