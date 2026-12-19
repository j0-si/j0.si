import { authClient } from "~/lib/auth-client";



export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuth();
  const session = await auth.getSession();

	if (!session.data) {
		return navigateTo({ path: "/i/login", query: { redirect: to.fullPath } });
	}
});