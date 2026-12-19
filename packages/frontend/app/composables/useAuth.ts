import { createAuthClient } from "better-auth/vue";
import config from "~/utils/config";

export function useAuth() {
  const headers = import.meta.server
    ? useRequestHeaders(["cookie"])
    : undefined;

  return createAuthClient({
    baseURL: config.backendHost,
    basePath: "/auth",
    fetchOptions: {
      headers,
      credentials: "include",
    },
  });
}