<script setup>
import { RouterView } from 'vue-router';
import Navigationbar from './components/Navigationbar.vue';
</script>

<template>
  <v-app>
    <Navigationbar />
    <v-main>
      <RouterView />
    </v-main>
  </v-app>
</template>


