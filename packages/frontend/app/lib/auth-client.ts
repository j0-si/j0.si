import config from '~/utils/config'
import { createAuthClient } from "better-auth/vue";
import { lastLoginMethodClient } from "better-auth/client/plugins"

export const authClient = createAuthClient({
  baseURL: config.backendHost,
  basePath: "/auth",

  fetchOptions: {
    credentials: "include",
  },

  plugins: [
    lastLoginMethodClient(),
  ]
});
export const { signIn, signUp, signOut, useSession } = authClient;