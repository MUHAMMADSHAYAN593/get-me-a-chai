"use client";

import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        card_number: "",
        expiration: "",
        cvv: "",
    });

    // ✅ Auto-fill session data when available
    useEffect(() => {
        if (session?.user) {
            setFormData((prev) => ({
                ...prev,
                full_name: session.user.name || "",
                email: session.user.email || "",
            }));
        }
    }, [session]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // ✅ Basic validation
        if (
            !formData.full_name ||
            !formData.email ||
            !formData.card_number ||
            !formData.expiration ||
            !formData.cvv
        ) {
            Swal.fire({
                icon: "error",
                title: "Payment Unsuccessful",
                text: "Please fill in all fields correctly!",
                background: "#1E1E2F",
                color: "#fff",
                confirmButtonColor: "#4f46e5",
            });
            return;
        }

        try {
            // ✅ Fake delay to simulate payment process
            await new Promise((resolve) => setTimeout(resolve, 2000));

            // ✅ Success Alert + Redirect
            Swal.fire({
                icon: "success",
                title: "Payment Successful!",
                text: `Thank you, ${formData.full_name}. Your payment has been processed successfully.`,
                background: "#1E1E2F",
                color: "#fff",
                confirmButtonColor: "#4f46e5",
            }).then(() => {
                const username = session?.user?.name?.split(" ")[0]?.toLowerCase() || "profile";
                router.push(`/${username}`);
            });


            // ✅ Reset card fields only
            setFormData((prev) => ({
                ...prev,
                card_number: "",
                expiration: "",
                cvv: "",
            }));
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Payment Failed",
                text: "Something went wrong. Please try again.",
                background: "#1E1E2F",
                color: "#fff",
                confirmButtonColor: "#ef4444",
            });
        }
    };

    // ✅ Show loading state while session is fetching
    if (status === "loading") {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <p className="text-gray-600 dark:text-gray-300">
                    Loading user info...
                </p>
            </div>
        );
    }

    return (
        <section className="pt-28 pb-10 min-h-[80vh]">
            <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                <div className="mx-auto max-w-5xl">
                    <h2 className="text-3xl font-bold text-white sm:text-4xl mb-8 text-center">
                        Secure Payment
                    </h2>

                    <div className="flex justify-center">
                        <form
                            onSubmit={handleSubmit}
                            className="w-full rounded-2xl border border-gray-600 bg-gray-900 p-6 shadow-xl sm:p-8 lg:max-w-xl"
                        >
                            {/* Full Name */}
                            <div className="mb-4">
                                <label
                                    htmlFor="full_name"
                                    className="block text-sm font-medium text-gray-300"
                                >
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="full_name"
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    className="mt-1 block w-full rounded-lg border border-gray-700 bg-gray-800 p-2.5 text-sm text-white focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div className="mb-4">
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-gray-300"
                                >
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={formData.email}
                                    disabled
                                    className="mt-1 block w-full rounded-lg border border-gray-700 bg-gray-700 p-2.5 text-sm text-gray-400 cursor-not-allowed"
                                />
                            </div>

                            {/* Card Number */}
                            <div className="mb-4">
                                <label
                                    htmlFor="card_number"
                                    className="block text-sm font-medium text-gray-300"
                                >
                                    Card Number
                                </label>
                                <input
                                    type="text"
                                    id="card_number"
                                    value={formData.card_number}
                                    onChange={handleChange}
                                    placeholder="xxxx-xxxx-xxxx-xxxx"
                                    className="mt-1 block w-full rounded-lg border border-gray-700 bg-gray-800 p-2.5 text-sm text-white focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            {/* Expiration Date */}
                            <div className="mb-4">
                                <label
                                    htmlFor="expiration"
                                    className="block text-sm font-medium text-gray-300"
                                >
                                    Expiration Date
                                </label>
                                <input
                                    type="text"
                                    id="expiration"
                                    value={formData.expiration}
                                    onChange={handleChange}
                                    placeholder="MM/YY"
                                    className="mt-1 block w-full rounded-lg border border-gray-700 bg-gray-800 p-2.5 text-sm text-white focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            {/* CVV */}
                            <div className="mb-6">
                                <label
                                    htmlFor="cvv"
                                    className="block text-sm font-medium text-gray-300"
                                >
                                    CVV
                                </label>
                                <input
                                    type="password"
                                    id="cvv"
                                    value={formData.cvv}
                                    onChange={handleChange}
                                    placeholder="•••"
                                    className="mt-1 block w-full rounded-lg border border-gray-700 bg-gray-800 p-2.5 text-sm text-white focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-400 transition duration-300"
                            >
                                Pay Now
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
