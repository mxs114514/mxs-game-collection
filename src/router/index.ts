import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/hurry',
      name: 'DontBeLate',
      component: () => import('@/games/DontBeLate/index.vue'),
    },
  ],
})

export default router
