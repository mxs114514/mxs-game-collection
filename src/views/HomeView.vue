<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-gray-50 pt-20 dark:bg-gray-900">
    <h1 class="mb-10 text-center text-4xl font-extrabold tracking-tight text-gray-800">
      🎮 游戏大厅
    </h1>

    <div class="mx-auto grid max-w-4xl grid-cols-1 gap-6 px-4 md:grid-cols-2 lg:grid-cols-3">
      <!-- 游戏 1 -->
      <RouterLink
        to="/hurry"
        class="group block rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:border-blue-500 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
      >
        <div
          class="mb-4 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600"
        >
          <span class="text-4xl">⏱️</span>
        </div>
        <h2 class="text-xl font-bold text-gray-900 group-hover:text-blue-600 dark:text-white">
          快迟到了
        </h2>
        <p class="mt-2 text-sm text-gray-500 italic">
          闹钟响了！你能赶在限时前全速通过凌乱的行程吗？
        </p>
      </RouterLink>

      <!-- 敬请期待 -->
      <div
        class="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 p-6 text-gray-400"
      >
        <span class="mb-2 text-2xl">➕</span>
        <span>敬请期待</span>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
