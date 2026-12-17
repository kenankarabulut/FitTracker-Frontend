<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAuth } from '@okta/okta-vue'
import type { CustomUserClaim } from '@okta/okta-auth-js'

const $auth = useAuth()
const claims = ref<{ claim: string; value: CustomUserClaim | CustomUserClaim[] }[]>([])

onMounted(async () => {
  const user = await $auth.getUser()
  for (const key in user) {
    const value = user[key]
    if (value !== undefined) {
      claims.value.push({ claim: key, value })
    }
  }
})
</script>

<template>
  <div id="profile">
    <h1>My User Profile (ID Token Claims)</h1>
    <table>
      <thead>
        <tr>
          <th>Claim</th>
          <th>Value</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(claim, index) in claims" :key="index">
          <td>{{ claim.claim }}</td>
          <td :id="'claim-' + claim.claim">{{ claim.value }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
