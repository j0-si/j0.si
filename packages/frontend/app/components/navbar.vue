<script setup lang="ts">
import { authClient } from '~/lib/auth-client';

const { data: session } = await authClient.useSession(useFetch);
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
        <div class="flex gap-1">
          <input type="text" placeholder="Username" />
          <input type="text" placeholder="Password" />
          <button>Sign Up</button>
          <button>Log in</button>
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

nav {
  text-align: end;
  font-size: 18px;
}

.nav-link {
  color: var(--color-gray-300);
}

.navbar-left,
.navbar-right {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
}

@media (hover: hover) {
  .navbar-brand:hover {
    text-shadow: 0 0 8px var(--color-text);
  }
}

</style>