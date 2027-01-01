import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {registerUser} from "../slices/authSlice" ; 
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useEffect } from "react";

const signupSchema = z.object({
    first_name:z.string()
                .trim()
                .min(3, "First name must contain at least 3 characters")
                .max(30, "First name cannot exceed 30 characters"),

    email_id:  z.email("Invalid email address")
                .lowercase("Email must be in lowercase"),
    password:  z.string()
                .min(8, "Password must contain at least 8 characters")
                .max(15, "Password cannot exceed 15 characters")
                .regex(/[A-Z]/, "At least one uppercase letter is required")
                .regex(/[a-z]/, "At least one lowercase letter is required")
                .regex(/[0-9]/, "At least one number is required")
                .regex(/[^A-Za-z0-9\s]/, "At least one special character is required")
});




function Signup() {

    const dispatch = useDispatch() ; 
    const navigate = useNavigate() ; 
    const {isAuthenticated, loading, error } = useSelector((state)=>state.authSlice) ; 

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(signupSchema),
        mode: "onTouched"
    });

   const onSubmit = async (data) => {
        dispatch(registerUser(data)) ; 
    };

    //after user gets logged in with correct credentials he should be redirected to home page
    useEffect(()=>{
        if(isAuthenticated)
        {
            navigate('/')
        }
    } ,[isAuthenticated,navigate]) //navigagte(is optional here ) but placed here as it is a constant

return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
        <form onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 w-full max-w-sm bg-white border border-gray-200 rounded-2xl p-8 shadow-sm" noValidate>

            <div className="text-center mb-2">
                <h1 className="text-3xl font-bold tracking-tight text-gray-800">
                    What<span className="text-blue-500">If</span>
                </h1>
                <p className="text-sm text-gray-500 mt-1">Create your account</p>
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="first_name" className="text-sm font-medium text-gray-700">First Name</label>
                <input id="first_name" {...register("first_name")} placeholder="Enter your name"
                    className="input w-full bg-white border-gray-300 text-gray-800 focus:outline-blue-400" />
                {errors.first_name && <span className="text-rose-500 text-xs">{errors.first_name.message}</span>}
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="email_id" className="text-sm font-medium text-gray-700">Email</label>
                <input id="email_id" {...register("email_id")} type="email" placeholder="Enter your email"
                    className="input w-full bg-white border-gray-300 text-gray-800 focus:outline-blue-400" />
                {errors.email_id && <span className="text-rose-500 text-xs">{errors.email_id.message}</span>}
            </div>

            <div className="flex flex-col gap-1.5">
                <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
                <input id="password" {...register("password")} type="password" placeholder="Enter your password"
                    className="input w-full bg-white border-gray-300 text-gray-800 focus:outline-blue-400" />
                {errors.password && <span className="text-rose-500 text-xs">{errors.password.message}</span>}
            </div>

            <button type="submit" disabled={isSubmitting}
                className="btn bg-blue-600 hover:bg-blue-700 text-white border-none shadow-none mt-2">
                {isSubmitting ? <span className="loading loading-spinner loading-sm"></span> : "Sign Up"}
            </button>

        </form>
    </div>
);

}

export default Signup;