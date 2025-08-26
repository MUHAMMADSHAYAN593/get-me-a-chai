"use client";
import { signIn, signOut } from "next-auth/react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import React from "react";
import {
    FaGoogle,
    FaLinkedin,
    FaTwitter,
    FaFacebook,
    FaGithub,
} from "react-icons/fa";

const Page = () => {
    const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
  if (status === "authenticated") {
    router.push("/dashboard");
  }
}, [status, router]);

if (status === "loading") {
  return (
    <div className="flex justify-center items-center h-screen text-white">
      Loading...
    </div>
  );
}


//   if (status === "loading") {
//     return <p className="text-center mt-10">Loading...</p>;
//   }
    return (
        <div className="flex items-center justify-center px-4 py-12 pt-32 bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]">

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-md text-center border border-white/20">
                {/* Heading */}
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    Welcome Back 👋
                </h1>
                <p className="text-gray-300 mb-6">
                    Login or Sign up to get your fans to support you.
                </p>

                {/* Social Login Buttons */}
                <div className="flex flex-col gap-3 w-full mb-6">
                    {/* Google */}
                    <button onClick={() => signIn("google")} className="flex items-center justify-center gap-3 w-full bg-white text-gray-800 font-semibold py-3 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition duration-300 cursor-pointer">
                        <FaGoogle size={22} className="text-red-500" />
                        Continue with Google
                    </button>

                    {/* LinkedIn */}
                    <button onClick={() => signIn("linkedin")} className="flex items-center justify-center gap-3 w-full bg-[#0077B5] text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition duration-300 cursor-pointer">
                        <FaLinkedin size={22} />
                        Continue with LinkedIn
                    </button>

                    {/* Twitter */}
                    <button onClick={() => signIn("twitter")} className="flex items-center justify-center gap-3 w-full bg-[#1DA1F2] text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition duration-300 cursor-pointer">
                        <FaTwitter size={22} />
                        Continue with Twitter
                    </button>

                    {/* Facebook */}
                    <button onClick={() => signIn("facebook")} className="flex items-center justify-center gap-3 w-full bg-[#1877F2] text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition duration-300 cursor-pointer">
                        <FaFacebook size={22} />
                        Continue with Facebook
                    </button>

                    {/* GitHub */}
                    <button  onClick={() => signIn("github", { callbackUrl: "/dashboard" })} className="flex items-center justify-center gap-3 w-full bg-black text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02] transition duration-300 cursor-pointer">
                        <FaGithub size={22} />
                        Continue with GitHub
                    </button>
                </div>


                {/* Divider */}
                <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 h-px bg-gray-500"></div>
                    <p className="text-gray-300 text-sm">OR</p>
                    <div className="flex-1 h-px bg-gray-500"></div>
                </div>

                {/* Email & Password Login */}
                <form className="flex flex-col gap-4">
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-gray-400 text-white placeholder-gray-300 focus:outline-none focus:border-yellow-400 transition"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-gray-400 text-white placeholder-gray-300 focus:outline-none focus:border-yellow-400 transition"
                    />
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold py-3 rounded-lg shadow-lg hover:opacity-90 transition duration-300"
                    >
                        Login
                    </button>
                </form>

                {/* Signup Link */}
                <p className="text-gray-300 mt-6 text-sm">
                    Don't have an account?{" "}
                    <span className="text-yellow-400 cursor-pointer hover:underline">
                        Sign Up
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Page;
