
import { useForm } from "react-hook-form"
import z from "zod"
import { FaEyeSlash, FaSpinner } from "react-icons/fa";
import { useState } from "react";
import { FaEye } from "react-icons/fa6";
import { zodResolver } from "@hookform/resolvers/zod";
import axiosInstance from "../../Axios/AxiosInstance";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";




// export default function Register() {
//   const [isloading, setIsLoading] = useState(false)
//   const navigate =useNavigate()

//  const schema  =z.object({
//   name:z.string().min(3,"Min length must be 3 characters").max(15,"Max length must be 15 character").nonempty('name is required'),
//   username:z.string().min(3,"min length must be 3 characters").max(15,"max length must be 15 characters").nonempty('username is required'),
//   email:z.string().email("invalid email"),
//    dateOfBirth:z.string().regex(/^\d{4}-\d{2}-\d{2}$/,"invalid date").refine((date)=>{
//    const userDate= new Date(date)
//    const now= new Date()
//    now.setHours(0,0,0,0)
//    return userDate < now
//    },"can't Enter future date"),
//  gender: z.enum(["male", "female"], {
//   message: "must be one of male or female"
// }),
//    password:z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"password must start with capital letter and...."),
//   rePassword:z.string()
//  }).refine((object)=>{
//  return object.password === object.rePassword},{
//   path:["rePassword"] ,error:("password and repassword must be same") 
// }
// )

// type RegisterValues = z.infer<typeof schema>


// const form = useForm <RegisterValues> ({
//   defaultValues:{
//   name: "",
//   username: "",
//   email: "",
//   dateOfBirth: "",
//   password: "",
//   rePassword: ""
//   },
//   resolver:zodResolver(schema),
//   mode:"all"
// })
// const {register , handleSubmit , formState , watch}=form


// const handleRegister= async(values:RegisterValues)=>{
// try {
//   setIsLoading(true)
//   console.log(values);
// const {data} = await axiosInstance.post("/users/signup", values)
// console.log(data)
// toast.success(data.message , {
//   position:"top-right" , autoClose:2000 , closeOnClick:true,theme:"colored"
// })
//  navigate("/login")

// } catch (error) {
//   if(axios.isAxiosError(error)){
//     console.log(error?.response?.data?.message); 
//      toast.error(error?.response?.data?.message,{
//   position:"top-right" , autoClose:2000 , closeOnClick:true,theme:"colored"
// })
//   }
 
// }
// finally{
// setIsLoading(false)
// }

// }
// const [showPassword, setShowPassword] = useState(false)
// const [showrePassword, setShowrePassword] = useState(false)
// const passwordValue= watch("password")
// const repasswordValue = watch("rePassword")

// type fieldConfigue={
//   name:keyof RegisterValues,
//   type?:string,
//   placeholder:string,
//   kind?:string
// }


// const fields: fieldConfigue[]=[
//   {name:"name",type:"text",placeholder:"Enter your Name"},
//   {name:"username",type:"text",placeholder:"Enter your username"},
//   {name:"email",type:"email",placeholder:"Enter your email"},
//   {name:"dateOfBirth",type:"date",placeholder:"Enter your dateOfBirth"},
//   {name:"gender",kind:"select",placeholder:"Enter your gender"},
//   {name:"password",type:"password",placeholder:"Enter your password"},
//   {name:"rePassword",type:"password",placeholder:"Enter your   rePassword"}
// ]

//   return (
//     <>
  
// <div className="min-h-screen bg-linear-to-br from-gray-950 via-gray-900 to-gray-800 flex items-center justify-center py-10 px-4">

//   <div className="bg-white w-full sm:w-[90%] md:w-[65%] lg:w-[50%] xl:w-[40%] mx-auto rounded-3xl shadow-2xl p-6 sm:p-8">

//     {/* Header */}
//     <div className="text-center mb-8">
//       <h1 className="text-4xl font-bold text-gray-900 mb-2">
//         Create Account
//       </h1>
//       <p className="text-gray-500 text-sm">
//         Join us today! Create your account to get started.
//       </p>
//       <div className="w-16 h-1 bg-orange-500 rounded-full mx-auto mt-4"></div>
//     </div>

//     <form onSubmit={handleSubmit(handleRegister)}  className="space-y-4">
//       {fields.map((field)=>field.kind==="select"? 
//       <div key={field.name} >
//         <label className="block text-sm font-semibold text-gray-700 mb-2">
//           Gender
//         </label>
//         <select
//         {...register("gender")}
//           defaultValue=""
//           className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100 text-gray-600"
//         >
//           <option value="" disabled>Select your gender</option>
//           <option value="male">male</option>
//           <option value="female">female</option>
//         </select>
//           {formState.errors.gender && <div role="alert" className="alert alert-error alert-soft mt-1.5">
//   <span className="font-semibold">{formState.errors.gender.message}</span>
// </div> }
//       </div>:   
//       <div key={field.name} className="relative">
//         <label className="block text-sm font-semibold text-gray-700 mb-2">
//           Your {field.name}
//         </label>
//         <input
//        {...register(field.name)}
//          type={
//           field.name==="password" ?
//           showPassword ? "text" : "password"
//           : field.name === "rePassword" ?
//           showrePassword ? "text" : "password"
//           : field.type

// }
//           className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
//           placeholder={field.placeholder}
//         />
//          {field.name==="password" &&  passwordValue? <span onClick={()=>setShowPassword(!showPassword)} className="absolute top-11 inset-e-3 text-xl">
//         {showPassword?<FaEye/>:<FaEyeSlash/>}</span>:""}
//          {field.name==="rePassword" && repasswordValue? <span onClick={()=>setShowrePassword(!showrePassword)} className="absolute top-11 inset-e-3 text-xl">
//         {showrePassword?<FaEye/>:<FaEyeSlash/>}</span>:""}
//         {formState.errors[field.name] && <div role="alert" className="alert alert-error alert-soft mt-1.5">
//   <span className="font-semibold">{formState.errors[field.name]?.message}</span>
// </div> }
//       </div>)}

     
//       {/* Button */}
//       <button
//         type="submit"
//         disabled={isloading}
//         className="w-full disabled:cursor-not-allowed disabled:opacity-70 bg-orange-500 flex justify-center cursor-pointer hover:bg-orange-600 text-white font-bold py-3 rounded-xl mt-4 transition duration-300 hover:shadow-lg hover:shadow-orange-200 active:scale-[0.98]"
//       >
//       {isloading ? <FaSpinner className="text-xl animate-spin" />:"Create Account"}
//       </button>

//       <p className="text-center text-sm text-gray-500 pt-2">
//         Already have an account?
//         <Link to="/login" className="text-orange-500 font-semibold hover:underline ml-1">
//           Login
//         </Link>
//       </p>

//     </form>
//   </div>
// </div>

//     </>
   
//   )
// }
export default function Register() {
  const [isloading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const schema = z.object({
    name: z.string().min(3, "Min length must be 3 characters").max(15, "Max length must be 15 character").nonempty('name is required'),
    username: z.string().min(3, "min length must be 3 characters").max(15, "max length must be 15 characters").nonempty('username is required'),
    email: z.string().email("invalid email"),
    dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "invalid date").refine((date) => {
      const userDate = new Date(date)
      const now = new Date()
      now.setHours(0, 0, 0, 0)
      return userDate < now
    }, "can't Enter future date"),
    gender: z.enum(["male", "female"], {
      message: "must be one of male or female"
    }),
    password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "password must start with capital letter and...."),
    rePassword: z.string()
  }).refine((object) => {
    return object.password === object.rePassword
  }, {
    path: ["rePassword"], error: ("password and repassword must be same")
  })

  type RegisterValues = z.infer<typeof schema>

  const form = useForm<RegisterValues>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      password: "",
      rePassword: ""
    },
    resolver: zodResolver(schema),
    mode: "all"
  })
  const { register, handleSubmit, formState, watch } = form

  const handleRegister = async (values: RegisterValues) => {
    try {
      setIsLoading(true)
      console.log(values);
      const { data } = await axiosInstance.post("/users/signup", values,{
        headers:{
        "Content-Type":"application/json"
    }
      })
      console.log(data)
      toast.success(data.message, {
        position: "top-right", autoClose: 2000, closeOnClick: true
        
      })
      navigate("/login")

    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log(error?.response?.data?.message);
        toast.error(error?.response?.data?.message, {
          position: "top-right", autoClose: 2000, closeOnClick: true
        })
      }

    }
    finally {
      setIsLoading(false)
    }
  }

  const [showPassword, setShowPassword] = useState(false)
  const [showrePassword, setShowrePassword] = useState(false)
  const passwordValue = watch("password")
  const repasswordValue = watch("rePassword")

  type fieldConfigue = {
    name: keyof RegisterValues,
    type?: string,
    placeholder: string,
    kind?: string
  }

  const fields: fieldConfigue[] = [
    { name: "name", type: "text", placeholder: "Enter your Name" },
    { name: "username", type: "text", placeholder: "Enter your username" },
    { name: "email", type: "email", placeholder: "Enter your email" },
    { name: "dateOfBirth", type: "date", placeholder: "Enter your dateOfBirth" },
    { name: "gender", kind: "select", placeholder: "Enter your gender" },
    { name: "password", type: "password", placeholder: "Enter your password" },
    { name: "rePassword", type: "password", placeholder: "Enter your   rePassword" }
  ]

return (
    <>
    <title>Register</title>
      <div className="min-h-screen bg-linear-to-br from-[#F1E7F7] via-[#FAF7FC] to-[#FCF3F8] flex items-center justify-center py-10 px-4">

        <div className="bg-white/90 backdrop-blur-lg border border-[#EADCF3]/70 w-full sm:w-[92%] md:w-[80%] lg:w-[65%] xl:w-[55%] mx-auto rounded-3xl shadow-[0_25px_70px_-15px_rgba(165,107,197,0.18)] p-6 sm:p-8 lg:p-10">

          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1 text-xs font-semibold tracking-wider uppercase rounded-full bg-[#F1E7F7] text-[#965DB5] mb-3">
              Get Started
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold bg-linear-to-r from-[#76518F] via-[#A56BC5] to-[#D995C7] bg-clip-text text-transparent mb-2">
              Create Account
            </h1>
            <p className="text-[#8E8294] text-sm">
              Join us today! Create your account to get started.
            </p>
            <div className="w-20 h-1.5 bg-linear-to-r from-[#A56BC5] via-[#C17BCB] to-[#D995C7] rounded-full mx-auto mt-4"></div>
          </div>

          <form onSubmit={handleSubmit(handleRegister)} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {fields.map((field) => field.kind === "select" ?
              <div key={field.name} className="w-full md:col-span-2">
                <label className="block text-sm font-semibold text-[#76518F] mb-1.5">
                  Gender
                </label>
                <select
                  {...register("gender")}
                  defaultValue=""
                  className="w-full bg-[#FAF7FC] border border-[#EADCF3] rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 hover:border-[#D995C7] focus:bg-white focus:border-[#A56BC5] focus:ring-4 focus:ring-[#C17BCB]/15 text-[#6F6475] cursor-pointer"
                >
                  <option value="" disabled>Select your gender</option>
                  <option value="male">male</option>
                  <option value="female">female</option>
                </select>
                {formState.errors.gender && <div role="alert" className="alert alert-error alert-soft mt-2 text-xs rounded-xl py-2 px-3">
                  <span className="font-semibold text-[15px]">{formState.errors.gender.message}</span>
                </div>}
              </div> :
              <div key={field.name} className="relative w-full">
                <label className="block text-sm font-semibold text-[#76518F] mb-1.5">
                  Your {field.name}
                </label>
                <input
                  {...register(field.name)}
                  type={
                    field.name === "password" ?
                      showPassword ? "text" : "password"
                      : field.name === "rePassword" ?
                        showrePassword ? "text" : "password"
                        : field.type

                  }
                  className="w-full bg-[#FAF7FC] border border-[#EADCF3] rounded-xl px-4 py-3 text-sm text-[#6F6475] placeholder:text-[#C7B3D0] outline-none transition-all duration-200 hover:border-[#D995C7] focus:bg-white focus:border-[#A56BC5] focus:ring-4 focus:ring-[#C17BCB]/15"
                  placeholder={field.placeholder}
                />
                {field.name === "password" && passwordValue ? <span onClick={() => setShowPassword(!showPassword)} className="absolute top-9.5 inset-e-3.5 text-lg text-[#A56BC5] hover:text-[#76518F] cursor-pointer transition-colors">
                  {showPassword ? <FaEye /> : <FaEyeSlash />}</span> : ""}
                {field.name === "rePassword" && repasswordValue ? <span onClick={() => setShowrePassword(!showrePassword)} className="absolute top-9.5 inset-e-3.5 text-lg text-[#A56BC5] hover:text-[#76518F] cursor-pointer transition-colors">
                  {showrePassword ? <FaEye /> : <FaEyeSlash />}</span> : ""}
                {formState.errors[field.name] && <div role="alert" className="alert alert-error alert-soft mt-2 text-xs rounded-xl py-2 px-3">
                  <span className="font-semibold text-[15px]">{formState.errors[field.name]?.message}</span>
                </div>}
              </div>)}

            {/* Button */}
            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                disabled={isloading}
                className="w-full disabled:cursor-not-allowed disabled:opacity-70 bg-linear-to-r from-[#A56BC5] via-[#C17BCB] to-[#D995C7] hover:from-[#965DB5] hover:via-[#A56BC5] hover:to-[#C17BCB] flex justify-center items-center cursor-pointer text-white font-bold py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#C69BE8]/30 active:scale-[0.99]"
              >
                {isloading ? <FaSpinner className="text-xl animate-spin" /> : "Create Account"}
              </button>

              <p className="text-center text-sm text-[#8E8294] pt-4">
                Already have an account?
                <Link to="/login" className="text-[#965DB5] font-semibold hover:text-[#76518F] hover:underline ml-1.5">
                  Login
                </Link>
              </p>
            </div>

          </form>
        </div>
      </div>
    </>
  )
}