/**
 * Auth.js Configuration for DoonSpa
 *
 * This file configures Auth.js for authentication with:
 * - Email/password authentication
 * - Role-based access control (ADMIN, CUSTOMER)
 * - Session management
 * - Protected routes
 */

import NextAuth from "next-auth";
import authConfig from "./config";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        (session.user as { role?: string }).role = token.role as string;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.role = (user as { role?: string }).role;
      }
      return token;
    },
  },
});