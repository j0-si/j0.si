import { authClient } from "~/lib/auth-client";



export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuth();
  const session = await auth.getSession();


  console.log("Auth session result:", session);

	if (!session.data) {
		return navigateTo({ path: "/i/login", query: { redirect: to.fullPath } });
	}
});