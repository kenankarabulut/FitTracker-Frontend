import { createRouter, createWebHistory } from 'vue-router'
import { LoginCallback, navigationGuard } from '@okta/okta-vue'
import HomeView from '../views/HomeView.vue'
import LoginComponent from '../views/LoginView.vue'
import ProfileComponent from '../views/ProfileView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
  },
  {
    path: '/login',
    component: LoginComponent,
  },
  {
    path: '/login/callback',
    component: LoginCallback,
  },
  {
    path: '/profile',
    component: ProfileComponent,
    meta: {
      requiresAuth: true,
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(navigationGuard)

export default router
