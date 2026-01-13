<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div class="game-container flex min-h-[50vh] flex-col items-center justify-center p-4">
    <h2 class="mb-4 text-2xl font-bold text-blue-600">快迟到了</h2>
    <div class="card rounded-xl bg-white p-6 text-center shadow-lg dark:bg-gray-800">
      <p class="mb-4 text-gray-600 dark:text-gray-300">我是游戏部分占位区域</p>
      <button
        type="button"
        class="rounded-full bg-indigo-600 px-6 py-2 font-medium text-white transition-all hover:bg-indigo-700 active:scale-95"
        @click="count++"
      >
        Points: {{ count }}
      </button>
    </div>
    <div class="mt-8">
      <RouterLink to="/" class="text-sm text-gray-500 underline hover:text-gray-900"
        >← 回到大厅</RouterLink
      >
    </div>
  </div>
</template>
