import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma";

if (!process.env.BETTER_AUTH_SECRET) throw new Error("BETTER_AUTH_SECRET is not configured");
if (!process.env.BETTER_AUTH_URL) throw new Error("BETTER_AUTH_URL is not configured");

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: { enabled: true, requireEmailVerification: true },
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "TECHNICIAN", input: false },
      active: { type: "boolean", required: false, defaultValue: true, input: false }
    }
  },
  session: { expiresIn: 60 * 60 * 12, updateAge: 60 * 60 * 2 },
  trustedOrigins: [process.env.BETTER_AUTH_URL]
});
