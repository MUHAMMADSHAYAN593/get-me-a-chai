"use client";
import React from "react";
import { useSession } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";
import { IoPerson } from "react-icons/io5";
import Image from "next/image";

const Username = ({ params }) => {
    const { data: session } = useSession();
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [amount, setAmount] = useState('');

    // Function to update the amount when a preset button is clicked
    const handlePresetClick = (presetAmount) => {
        setAmount(presetAmount);
    };

    return (
        <div className="min-h-screen pt-20">
            {/* Cover Image */}
            <div className="relative">
                <img
                    className="object-cover w-full h-[250px] md:h-[350px] rounded-b-xl"
                    src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3Ijo2MjAsIndlIjoxfQ%3D%3D/18.gif?token-hash=t5dq-t9ssGEi8lA1qizOewYUV9XEUA5-WZclJDhOr1c%3D&token-time=1756944000"
                    alt="Cover"
                />

                {/* Profile Image */}
                <div className="absolute left-1/2 bottom-[-65px] transform -translate-x-1/2">
                    <Image
                        width={130}
                        height={130}
                        src={session?.user?.image || "/default-avatar.png"}
                        alt={session?.user?.name || "User"}
                        className="rounded-full border-4 border-gray-900 shadow-xl"
                    />
                </div>
            </div>

            {/* User Info */}
            <div className="mt-20 text-center">
                <h1 className="text-2xl md:text-3xl font-bold text-white">
                    {session?.user?.name || "Guest User"}
                </h1>
                <p className="text-gray-400 text-sm md:text-base">
                    {session?.user?.email || "No email available"}
                </p>
            </div>

            {/* Payment Section */}
            <div className="payments flex flex-col md:flex-row gap-6 w-[90%] md:w-[80%] mx-auto mt-10">
                {/* Supporters Card */}
                <div className="supporters w-full md:w-1/2 bg-gray-800 p-5 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold text-white mb-3">Supporters</h2>
                    <ul className="space-y-3">
                        <li className="bg-gray-700 p-4 rounded-lg shadow-md flex items-start gap-4">

                            {/* Icon: Aligned to the left */}
                            <IoPerson size={24} className="text-blue-400 mt-1 flex-shrink-0" />

                            {/* Content: A container for the text, allowing it to wrap properly */}
                            <div>
                                <p className="text-gray-200">
                                    <span className="font-bold">Ahsan</span> donated <span className="text-green-400 font-semibold">$30</span> 🎉
                                </p>
                                <p className="text-gray-400 text-sm mt-1 italic">
                                    "Keep up the great work!"
                                </p>
                            </div>

                        </li>
                        <li className="bg-gray-700 p-4 rounded-lg shadow-md flex items-start gap-4">
                            {/* Icon */}
                            <IoPerson size={24} className="text-blue-400 mt-1 flex-shrink-0" />

                            {/* Content Wrapper */}
                            <div>
                                <p className="text-gray-200">
                                    <span className="font-bold">Bilal</span> donated <span className="text-green-400 font-semibold">$15</span> 🚀
                                </p>
                                <p className="text-gray-400 text-sm mt-1 italic">
                                    "Love your content!"
                                </p>
                            </div>
                        </li>

                        <li className="bg-gray-700 p-4 rounded-lg shadow-md flex items-start gap-4">
                            {/* Icon */}
                            <IoPerson size={24} className="text-blue-400 mt-1 flex-shrink-0" />

                            {/* Content Wrapper */}
                            <div>
                                <p className="text-gray-200">
                                    <span className="font-bold">Sara</span> donated <span className="text-green-400 font-semibold">$25</span> ❤️
                                </p>
                                <p className="text-gray-400 text-sm mt-1 italic">
                                    "Thanks for inspiring us!"
                                </p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Donation Card */}
                <div className="makepayments w-full md:w-1/2 bg-gray-800 p-6 rounded-xl shadow-lg flex flex-col items-center">
                    {/* Heading and Sub-heading */}
                    <h2 className="text-2xl font-semibold text-white mb-3">Make a Donation</h2>
                    <p className="text-gray-300 text-center mb-6">
                        Support {session?.user?.name || "this creator"} by making a donation ❤️
                    </p>

                    {/* Donate Button */}
                    <Link href="/checkout">
                    <button
                        // onClick={() => router.push("/checkout")}
                        className="w-full bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg shadow-md text-white font-semibold text-lg"
                    >
                        Donate Now
                    </button>
                    </Link>
                </div>

            </div>

            {/* Footer */}
            <div className="text-center mt-10 pb-10">
                <p className="text-gray-500 text-sm">
                    © {new Date().getFullYear()} | Built with ❤️ by Shayan
                </p>
            </div>
        </div>
    );
};

export default Username;
