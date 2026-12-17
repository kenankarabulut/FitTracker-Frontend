<!-- src/App.vue -->
<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from '@okta/okta-vue'

const $auth = useAuth()
const $route = useRoute()
const authenticated = ref(false)

async function isAuthenticated() {
  authenticated.value = await $auth.isAuthenticated()
}

async function logout() {
  await $auth.signOut()
}

watch(() => $route.path, isAuthenticated)

onMounted(() => {
  isAuthenticated()
  $auth.authStateManager.subscribe(isAuthenticated)
})
</script>

<template>
  <header>
    <h1>FitTracker Dashboard</h1>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
      <RouterLink v-if="!authenticated" to="/login">Login</RouterLink>
      <RouterLink v-if="authenticated" to="/profile">Profile</RouterLink>
      <a v-if="authenticated" href="#" @click.prevent="logout">Logout</a>
    </nav>
  </header>
  <RouterView />
</template>

<style scoped>
nav {
  font-size: 14px;
  text-align: center;
}

nav a {
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border-left: 0;
}
</style>
