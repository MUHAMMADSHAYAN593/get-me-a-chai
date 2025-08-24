"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    profileImage: "",
    coverImage: "",
    razorpayKey: "",
  });

  // Redirect if not logged in
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (session) {
      setFormData({
        name: session.user?.name || "",
        email: session.user?.email || "",
        username: session.user?.name?.toLowerCase().replace(/\s+/g, "") || "",
        profileImage: session.user?.image || "",
        coverImage: "",
        razorpayKey: "",
      });
    }
  }, [status, session, router]);

  // Show loading state
  if (status === "loading") {
    return <p className="text-center mt-10 text-white">Loading...</p>;
  }

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Save form data
  const handleSave = (e) => {
    e.preventDefault();
    console.log("Saved Data:", formData);
    alert("Profile updated successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-950 pt-28 px-6 md:px-20">
      <div className="max-w-3xl mx-auto bg-gray-900 shadow-xl rounded-2xl p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Welcome, {session?.user?.name || "User"} 👋
        </h1>
        <p className="text-gray-400 mb-6">Manage your profile and credentials</p>

        <form className="space-y-5" onSubmit={handleSave}>
          {/* Name */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Choose a username"
            />
          </div>

          {/* Profile Image */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Profile Picture URL</label>
            <input
              type="text"
              name="profileImage"
              value={formData.profileImage}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Paste image URL"
            />
            {formData.profileImage && (
              <img
                src={formData.profileImage}
                alt="Profile Preview"
                className="w-20 h-20 rounded-full mt-3 border border-gray-700 shadow-lg"
              />
            )}
          </div>

          {/* Cover Image */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Cover Image URL</label>
            <input
              type="text"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Paste cover image URL"
            />
            {formData.coverImage && (
              <img
                src={formData.coverImage}
                alt="Cover Preview"
                className="w-full h-32 object-cover rounded-lg mt-3 border border-gray-700 shadow-lg"
              />
            )}
          </div>

          {/* Razorpay Credentials */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Razorpay API Key</label>
            <input
              type="text"
              name="razorpayKey"
              value={formData.razorpayKey}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Razorpay API Key"
            />
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 transition-all px-6 py-3 rounded-lg shadow-md text-white font-semibold"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
