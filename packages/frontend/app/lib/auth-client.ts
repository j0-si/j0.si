import { createAuthClient } from "better-auth/vue";
import prodRuntimeConfig from '@/../config'
import devRuntimeConfig from '@/../config.dev'

const config = process.env.NODE_ENV === "production" ?
  prodRuntimeConfig : devRuntimeConfig;

export const authClient = createAuthClient({
  baseURL: config.backendHost,
  basePath: "/auth",
});
export const { signIn, signUp, signOut, useSession } = authClient;