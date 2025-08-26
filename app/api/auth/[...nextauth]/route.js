import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      authorization: {
        params: {
          scope: "read:user user:email",
          prompt: "consent",   // 👈 Force GitHub to always ask for authorization
        },
      }
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  callbacks: {
    async redirect({ url, baseUrl }) {
      // Always return the correct base URL dynamically
      return baseUrl;
    },

    pages: {
      signIn: "/login", // custom login page
    }
  }
});

export { handler as GET, handler as POST };
