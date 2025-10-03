<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth'

const email = ref('')
const password = ref('')
const auth = useAuthStore()

const onSubmit = async () => {
  try {
    await auth.login(email.value, password.value)
    navigateTo('/dashboard')
  } catch {
    alert('Login fallido')
  }
}
</script>

<template>
  <div class="min-h-screen bg-white text-black dark:bg-neutral-900 dark:text-white flex flex-col justify-center items-center">
    <h1 class="text-3xl font-bold text-green-500 mb-4">Inicia Sesión</h1>
    <form @submit.prevent="onSubmit" class="space-y-4 p-12 w-full max-w-md">
      <input v-model="email" type="email" placeholder="Email" class="border p-2 w-full rounded" />
      <input v-model="password" type="password" placeholder="Password" class="border p-2 w-full rounded" />
      <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded w-full">Entrar</button>
    </form>
  </div>
</template>