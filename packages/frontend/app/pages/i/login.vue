<script setup lang="ts">
import { authClient } from '~/lib/auth-client';
import config from '~/utils/config';

const api = useApi();

const availability: {
  discord: boolean;
} = await api("/auth/availability", {
  method: "GET"
});

const { data: session } = await authClient.useSession(useFetch);

const discordSignIn = async () => {
  const data = await authClient.signIn.social({
    provider: "discord",
    callbackURL: `${config.frontendHost}`,
  })
}
</script>

<template>
  <main>
    <h1>Login</h1>

    <div class="login-container">
      <div v-if="availability.discord">
        <button @click="discordSignIn">Login with Discord</button>
      </div>
    </div>
  </main>
</template>

<style>
.supporter-list {
  font-size: 20px;
  list-style: none;
  padding: 0;
  margin: 8px;
}

.supporter-list > li {
  user-select: none;
  padding: 3px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3px;
}

.link-icon {
  cursor: pointer;
  padding: .25rem;
  line-height: 0;
}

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
