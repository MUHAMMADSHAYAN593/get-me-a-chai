import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import mongoose from "mongoose";
import User from "@/app/models/User";
import Payment from "@/app/models/Payments";

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/login", // custom login page
  },

  // callbacks: {
  //   // ✅ Sign In callback
  //   async signIn({ user, account }) {
  //     try {
  //       if (account.provider === "github") {
  //         // Connect to MongoDB
  //         await mongoose.connect(process.env.MONGODB_URI);

  //         // Check if user exists
  //         let currentUser = await User.findOne({ email: user.email });

  //         // If user doesn't exist, create one
  //         if (!currentUser) {
  //           currentUser = new User({
  //             email: user.email,
  //             name: user.name || "New User",
  //             username: user.email.split("@")[0],
  //             profilepic: user.image || "/default-avatar.png",
  //             coverpic: "/default-cover.jpg",
  //           });

  //           await currentUser.save();
  //         }

  //         // Update session data
  //         user.name = currentUser.username;
  //         user.id = currentUser._id;
  //       }

  //       return true; // ✅ Must return true for successful login
  //     } catch (error) {
  //       console.error("SignIn Error:", error);
  //       return false;
  //     }
  //   },

  //   // ✅ Include user ID in session
  //   async session({ session }) {
  //     const currentUser = await User.findOne({ email: session.user.email });
  //     session.user.id = currentUser._id;
  //     session.user.username = currentUser.username;
  //     return session;
  //   },
  // },
});

export { handler as GET, handler as POST };
