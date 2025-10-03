<script setup lang="ts">
import { ref, onMounted } from 'vue'

const isDark = ref(false)

const toggleDark = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

onMounted(() => {
  if (localStorage.getItem('theme') === 'dark') {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
})
</script>

<template>
  <div class="min-h-screen bg-white text-black dark:bg-neutral-900 dark:text-white">
    <header class="p-4 border-b flex justify-between items-center dark:border-neutral-700">
      <h1 class="text-xl font-bold">SoftOil - ToDo App</h1>
      <button 
        @click="toggleDark" 
        class="p-2 rounded bg-gray-200 dark:bg-gray-800"
      >
        <Heroicon v-if="!isDark" name="MoonIcon" />
        <Heroicon v-else name="SunIcon" />
      </button>
    </header>

    <main class="p-6">
      <NuxtPage />
    </main>
  </div>
</template>