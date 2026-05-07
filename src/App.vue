<script setup>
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


