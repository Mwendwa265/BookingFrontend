import Admin from '@/components/Admin.vue'
import Book from '@/components/Book.vue'
import Cars from '@/components/cars.vue'
import Home from '@/components/Home.vue'
import Login from '@/components/Login.vue'
import Packages from '@/components/Packages.vue'
import Profile from '@/components/Profile.vue'
import Register from '@/components/Register.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home,
    },
    {
      path: '/Profile',
      name: 'Profile',
      component: Profile,
    },
    {
      path: '/Admin',
      name: 'Admin',
      component: Admin,
    },
    {
      path: '/Register',
      name: 'Register',
      component: Register,
    },
    {
      path:'/Login',
      name:'Login',
      component: Login,
    },
    {
      path:'/Cars',
      name:'Cars',
      component:Cars,
    },
    {
      path:'/Book',
      name:'Book',
      component:Book,
    },
    {
      path:'/Packages',
      name:'Packages',
      component:Packages,
    },
  ],
})

export default router
