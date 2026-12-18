<script setup lang="ts">
import { authClient } from '~/lib/auth-client';
import config from '~/utils/config';

const api = useApi();
const route = useRoute()

const availability: {
  discord: boolean;
} = await api("/auth/availability", {
  method: "GET"
});

const lastMethod = authClient.getLastUsedLoginMethod()
const { data: session } = await useAsyncData("session", () => 
  useAuth().getSession().then(res => res.data)
)

if (session.value) {
  navigateTo(`${route.query.redirect || "/"}`)
}

const discordSignIn = async () => {
  const data = await authClient.signIn.social({
    provider: "discord",
    callbackURL: `${config.frontendHost}${route.query.redirect || ""}`,
  })
}
</script>

<template>
  <main>
    <h1>Log in</h1>

    <div class="login-container">
      <div v-if="availability.discord">
        <button @click="discordSignIn">Log in with Discord</button>
      </div>
    </div>
  </main>
</template>

<style>
.login-container {
  width: 100%;
  max-width: 32rem;
  min-height: 16rem;
  background: #353046;
  border: 1px solid rgb(100, 91, 122);
  border-radius: .75rem;
  margin: 1.5rem auto;
  padding: .75rem;
}
</style>
