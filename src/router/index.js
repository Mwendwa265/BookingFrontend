import Admin from '@/components/Admin.vue'
import Home from '@/components/Home.vue'
import Login from '@/components/Login.vue'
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

 ],
})

export default router
