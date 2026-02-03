"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation"; 
import axios from "axios";
import toast from "react-hot-toast";

export default function SignupPage() {

    const router = useRouter();
    const [user , setUser] = React.useState({
        username : "",
        email : "",
        password : ""
    });

    const [buttonDisabled , setButtonDisabled] = React.useState(false);
    const [loading , setLoading] = React.useState(false);

    const onSignup = async () => {
        try {
            setLoading(true);
            const response = await axios.post('/api/users/signup' , user);
            console.log("Signup successfull" , response.data);
            router.push("/login");
        } catch (error:any) {
            console.log("Signup failed" , error);
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if(user.username.length > 0 && user.email.length > 0 && user.password.length > 0){
            setButtonDisabled(false);
        } else {
            setButtonDisabled(true);
        }
    },[user]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0f14] via-[#12121c] to-[#0a0a10] px-4">
            
            <div className="relative w-full max-w-md rounded-3xl p-[1px] bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-pink-500/40">
                
                <div className="bg-[#161622] border border-gray-700 rounded-3xl p-8 shadow-2xl">

                    <h1 className="text-white text-center text-3xl font-bold mb-1">
                        {loading ? "Processing…" : "Create Account"}
                    </h1>

                    <p className="text-gray-400 text-center mb-8 text-sm">
                        Sign up to get started
                    </p>

                    <div className="space-y-5">

                        <div>
                            <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                                Username
                            </label>
                            <input 
                                type="text"
                                value={user.username}
                                onChange={(e) => setUser({...user , username : e.target.value})}
                                placeholder="yourname"
                                className="w-full px-4 py-3 rounded-xl bg-[#0f0f14] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                                Email
                            </label>
                            <input 
                                type="text"
                                value={user.email}
                                onChange={(e) => setUser({...user , email : e.target.value})}
                                placeholder="you@example.com"
                                className="w-full px-4 py-3 rounded-xl bg-[#0f0f14] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                                Password
                            </label>
                            <input 
                                type="password"
                                value={user.password}
                                onChange={(e) => setUser({...user , password : e.target.value})}
                                placeholder="••••••••"
                                className="w-full px-4 py-3 rounded-xl bg-[#0f0f14] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            />
                        </div>

                        <button 
                            onClick={onSignup}
                            disabled={buttonDisabled || loading}
                            className={`w-full mt-6 py-3 rounded-xl font-semibold tracking-wide transition-all duration-300
                                ${buttonDisabled || loading
                                    ? "bg-gray-700 cursor-not-allowed text-gray-300"
                                    : "bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/30 text-white"
                                }`}
                        >
                            {loading ? "Creating account…" : "Sign Up"}
                        </button>

                        <Link 
                            href="/login"
                            className="block text-center text-sm text-gray-400 hover:text-white transition mt-4"
                        >
                            Already have an account? <span className="text-blue-400">Login</span>
                        </Link>

                    </div>
                </div>
            </div>
        </div>
    );
}
