"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function VerifyEmailPage() {

    const [token, setToken] = useState("");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

    const verifyUserEmail = async () => {
        try {
            await axios.post('/api/users/verifyemail', { token });
            setVerified(true);
        } catch (error: any) {
            setError(true);
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
    }, []);

    useEffect(() => {
        if (token.length > 0) {
            verifyUserEmail();
        }
    }, [token]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0f14] via-[#12121c] to-[#0a0a10] px-4">
            
            <div className="relative w-full max-w-lg rounded-3xl p-[1px] bg-gradient-to-r from-orange-500/40 via-pink-500/40 to-purple-500/40">
                
                <div className="bg-[#161622] border border-gray-700 rounded-3xl p-10 shadow-2xl text-center">

                    <h1 className="text-3xl font-bold text-white mb-2">
                        Verify Email
                    </h1>

                    <p className="text-gray-400 mb-6">
                        We’re confirming your email address
                    </p>

                    <div className="mb-6">
                        <span className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
                            Verification Token
                        </span>
                        <span className="inline-block px-4 py-2 rounded-xl bg-[#0f0f14] border border-gray-700 text-gray-300 font-mono break-all">
                            {token ? token : "No token found"}
                        </span>
                    </div>

                    {verified && (
                        <div className="mt-6">
                            <h2 className="text-xl font-semibold text-green-400 mb-4">
                                ✅ Email Verified Successfully
                            </h2>
                            <Link
                                href="/login"
                                className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-500/30 transition"
                            >
                                Go to Login
                            </Link>
                        </div>
                    )}

                    {error && (
                        <div className="mt-6">
                            <h2 className="text-xl font-semibold text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                                ❌ Verification Failed
                            </h2>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
