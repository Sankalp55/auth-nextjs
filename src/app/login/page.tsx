"use client"
import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function LoginPage() {
    const router = useRouter();
    const [user , setUser] = React.useState({
        email : "",
        password : ""
    });

    const [buttonDisabled , setButtonDisabled] = React.useState(false);
    const [loading , setLoading] = React.useState(false);

    const onLogin = async () => {
        try {
            setLoading(true);
            const response = await axios.post('/api/users/login' , user);
            console.log("Login Successful" , response.data);
            toast.success("Login Successful");
            router.push("/profile");
        } catch (error:any) {
            console.log("Login failed" , error.message);
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if(user.email.length > 0 && user.password.length > 0){
            setButtonDisabled(false);
        } else {
            setButtonDisabled(true);
        }
    },[user]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0f14] via-[#12121c] to-[#0a0a10] px-4">
            
            <div className="relative w-full max-w-md rounded-3xl p-[1px] bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-pink-500/40">
                <div className="bg-[#161622] rounded-3xl p-8 shadow-2xl">

                    <h1 className="text-white text-center text-3xl font-bold tracking-tight mb-1">
                        {loading ? "Processing…" : "Welcome Back"}
                    </h1>

                    <p className="text-gray-400 text-center mb-8 text-sm">
                        Login to continue to your dashboard
                    </p>

                    <div className="space-y-5">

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
                            onClick={onLogin}
                            disabled={buttonDisabled || loading}
                            className={`w-full mt-6 py-3 rounded-xl font-semibold tracking-wide transition-all duration-300
                                ${buttonDisabled || loading
                                    ? "bg-gray-700 cursor-not-allowed text-gray-300"
                                    : "bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/30 text-white"
                                }`}
                        >
                            {loading ? "Logging in…" : "Login"}
                        </button>

                        <Link 
                            href="/signup"
                            className="block text-center text-sm text-gray-400 hover:text-white transition mt-4"
                        >
                            Don&apos;t have an account? <span className="text-blue-400">Create one</span>
                        </Link>

                    </div>
                </div>
            </div>
        </div>
    )
}
