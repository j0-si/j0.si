import { authClient } from "~/lib/auth-client";

export default defineNuxtRouteMiddleware(async (to) => {
	// const { data: session } = await authClient.useSession(useFetch);
  const { data: session } = await useAsyncData("session", () => 
    useAuth().getSession().then(res => res.data)
  )

	if (!session.value) {
		return navigateTo({ path: "/i/login", query: { redirect: to.fullPath } });
	}
});