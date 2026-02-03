"use client";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const route = useRouter();
  const [data, setData] = useState("Nothing");

  const getUserDetails = async () => {
    const res = await axios.get("/api/users/me");
    console.log(res.data.data);
    setData(res.data.data._id);
  };

  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logged out successfully");
      route.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f14] via-[#12121c] to-[#0a0a10] flex items-center justify-center px-4">
      
      <div className="w-full max-w-2xl bg-[#161622] border border-gray-700 rounded-3xl shadow-2xl p-8">

        <h1 className="text-3xl font-bold text-white text-center mb-2">
          User Profile
        </h1>
        <p className="text-gray-400 text-center mb-6">
          Manage your account & session
        </p>

        <div className="border border-gray-700 rounded-2xl p-6 mb-6 bg-[#0f0f14]">
          <h2 className="text-sm uppercase tracking-wide text-gray-400 mb-2">
            User ID
          </h2>

          <div className="text-white text-lg font-mono break-all">
            {data === "Nothing" ? (
              <span className="text-gray-500">No data loaded</span>
            ) : (
              <Link
                href={`/profile/${data}`}
                className="text-blue-400 hover:text-blue-300 transition"
              >
                {data}
              </Link>
            )}
          </div>
        </div>

        <p className="text-gray-400 text-center mb-8">
          This is your profile dashboard.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <button
            onClick={getUserDetails}
            className="px-6 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-500/30 transition"
          >
            Get User Details
          </button>

          <button
            onClick={logout}
            className="px-6 py-3 rounded-xl font-medium text-white bg-gradient-to-r from-red-500 to-pink-600 hover:scale-[1.03] hover:shadow-lg hover:shadow-red-500/30 transition"
          >
            Logout
          </button>

        </div>
      </div>
    </div>
  );
}
