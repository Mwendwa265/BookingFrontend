<script setup>
import { computed } from 'vue'
import { useRouter } from "vue-router";
import { useAuth } from '../services/auth'

const { isAuthenticated, isAdmin, logout } = useAuth()
const router = useRouter();

const showAuthLinks = computed(() => isAuthenticated.value)
const showAdminLink = computed(() => isAdmin.value)
</script>
<template>
  <v-app-bar color="primary">
    <template v-if="showAuthLinks">
      <v-btn v-if="showAdminLink" to="/Admin">Admin</v-btn>
      <v-btn to="/Cars">Cars</v-btn>
      <v-btn to="/Packages">Packages</v-btn>
      <v-menu>
        <template #activator="{ props }">
          <v-btn v-bind="props" icon>
            <v-icon>mdi-account</v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item>
            <v-btn color="primary" to="/Profile">Profile</v-btn>
          </v-list-item>
          <v-list-item>
            <v-btn color="primary" @click="() => { logout(); router.push('/') }" class="mdi mdi-logout-variant">Logout</v-btn>
          </v-list-item>
        </v-list>
      </v-menu>
    </template>
    <template v-else>
      <v-btn to="/">Home</v-btn>
      <v-btn to="/Login">Login</v-btn>
      <v-btn to="/Register">Register</v-btn>
    </template>
  </v-app-bar>
</template>