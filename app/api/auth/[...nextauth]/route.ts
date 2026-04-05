import NextAuth from "next-auth";
import TwitterProvider from "next-auth/providers/twitter";

const handler = NextAuth({
  providers: [
    TwitterProvider({
      clientId: process.env.TWITTER_CONSUMER_KEY!,
      clientSecret: process.env.TWITTER_CONSUMER_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token.username) {
        (session.user as { username?: string }).username = token.username as string;
      }
      return session;
    },
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.username = (profile as { screen_name?: string }).screen_name;
      }
      return token;
    },
  },
});

export { handler as GET, handler as POST };
