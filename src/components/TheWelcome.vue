<!-- src/components/TheWelcome.vue -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import axios from 'axios'

interface FitTrackerEntry {
  id: number
  name: string
  gram: number
  calories: number
  carbohydrates: number
  protein: number
  date: string
}

const entries = ref<FitTrackerEntry[]>([])
const newEntry = ref({
  name: '',
  gram: 100,
  calories: 0,
  carbohydrates: 0,
  protein: 0,
  date: new Date().toISOString().slice(0, 10),
})

async function load() {
  const baseUrl = import.meta.env.VITE_BACKEND_BASE_URL
  const response = await axios.get<FitTrackerEntry[]>(baseUrl + '/entries')
  entries.value = response.data
}

async function post() {
  const baseUrl = import.meta.env.VITE_BACKEND_BASE_URL
  const response = await axios.post<FitTrackerEntry>(baseUrl + '/entries', newEntry.value)
  entries.value.push(response.data)
}

onMounted(() => {
  load()
})
</script>

<template>
  <div class="diary">
    <h2>Neuer Eintrag</h2>
    <form @submit.prevent="post">
      <label>
        Lebensmittel
        <input v-model="newEntry.name" placeholder="z. B. Brot" required />
      </label>
      <label>
        Gramm
        <input v-model.number="newEntry.gram" type="number" min="1" />
      </label>
      <label>
        Kalorien (kcal)
        <input v-model.number="newEntry.calories" type="number" min="0" step="0.1" />
      </label>
      <label>
        Kohlenhydrate (g)
        <input v-model.number="newEntry.carbohydrates" type="number" min="0" step="0.1" />
      </label>
      <label>
        Protein (g)
        <input v-model.number="newEntry.protein" type="number" min="0" step="0.1" />
      </label>
      <label>
        Datum
        <input v-model="newEntry.date" type="date" />
      </label>
      <button type="submit">Hinzufügen</button>
    </form>

    <h2>Meine Einträge</h2>
    <p v-if="entries.length === 0">Noch keine Einträge.</p>
    <ul>
      <li v-for="entry in entries" :key="entry.id">
        <strong>{{ entry.name }}</strong> ({{ entry.gram }}g) – {{ entry.calories }} kcal,
        {{ entry.carbohydrates }}g KH, {{ entry.protein }}g Protein · {{ entry.date }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.diary {
  margin-top: 1rem;
}
form {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 0.75rem;
  margin-bottom: 2rem;
}
label {
  display: flex;
  flex-direction: column;
  font-size: 0.9rem;
  gap: 0.25rem;
}
input {
  padding: 0.4rem;
}
button {
  align-self: end;
  padding: 0.5rem;
  cursor: pointer;
}
li {
  padding: 0.4rem 0;
}
</style>
