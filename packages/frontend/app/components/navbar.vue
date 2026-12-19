<script setup lang="ts">
import { authClient } from '~/lib/auth-client';

const session = authClient.useSession()
const route = useRoute()

const logOut = async () => {
  await authClient.signOut()
  location.reload()
}
</script>

<template>
  <header>
    <div class="navbar-container">
      <div class="navbar-left">
        <div class="navbar-brand">
          <NuxtLink to="/" class="brand">j0.si</NuxtLink>
        </div>
        <nav>
          <ul class="nav-links">
            <li>
              <NuxtLink to="/i/supporters" class="nav-link">Supporters</NuxtLink>
            </li>
          </ul>
        </nav>
      </div>
      <div class="navbar-right">
        <div class="flex items-center">
          
          <div v-if="session.data" class="flex items-center">
            <ul class="nav-links">
              <li>
              <NuxtLink to="/i/links">Links</NuxtLink>
              </li>
            </ul>

            <div class="flex items-center gap-2">
              {{ session.data?.user.name }}
              <button @click="logOut">Log out</button>
            </div>
          </div>
          <div v-else>
            <NuxtLink to="/i/login">Log in</NuxtLink>
          </div>

        </div>
      </div>
    </div>
  </header>
</template>


<style scoped>
header {
  width: 100dvw;

  position: sticky;
  top:  0;
  left: 0;
  background: var(--color-navbar-background);
  box-shadow: 0 0 .64rem black;
  backdrop-filter: blur(8px);
  display: grid;
  align-items: center;
  z-index: 67;
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 72rem;
  height: var(--navbar-height);
  padding: .12rem 2.5rem;
  margin: 0 auto;
}

.navbar-brand {
  display: flex;
  text-align: start;
  font-size: 1.5rem;
  font-weight: 600;
  margin-left: 1.25rem;
  text-shadow: 0 0 5px var(--color-text);
  align-items: center;
  transition: 0.36s;
  & > a {
    padding: 0 .8rem;
    color: var(--color-text);
  }
}

.nav-links {
  color: var(--color-gray-300);
  font-size: 18px;
  text-align: end;
}
.nav-links > li > a {
  padding: .375rem .75rem;
  margin: 0 .375rem;
}

.navbar-left,
.navbar-right {
  display: flex;
  flex-direction: row;
  align-items: center;
}

@media (hover: hover) {
  .navbar-brand:hover {
    text-shadow: 0 0 8px var(--color-text);
  }
}

</style>