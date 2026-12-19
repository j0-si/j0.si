import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { lastLoginMethod } from "better-auth/plugins"
import { prisma } from "@/db";
import { isDiscordLoginAvailable } from "./authAvailability";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  basePath: '/auth',
  trustedOrigins: [process.env.HOSTNAME!],

  socialProviders: {
    // discord auth
    ...isDiscordLoginAvailable() ? {
      discord: {
        clientId: process.env.DISCORD_CLIENT_ID!,
        clientSecret: process.env.DISCORD_CLIENT_SECRET!,
        mapProfileToUser: (profile) => ({
          email: profile.email ?? `${profile.id}@discord.placeholder.invalid`,
        }),
      }
    } : {},
  },

  plugins: [
    lastLoginMethod(),
  ],

  advanced: {
    cookies: {
      state: {
        attributes: {
          sameSite: "none",
          secure: true,
        },
      },
      session_token: {
        attributes: {
          sameSite: "none",
          secure: true,
        },
      },
    },
  },
});