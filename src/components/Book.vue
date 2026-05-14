<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const purchased = ref(false)

const carName = computed(() => route.query.name || '')
const carBrand = computed(() => route.query.brand || '')
const carImage = computed(() => route.query.image || '')
const carDescription = computed(() => route.query.description || '')
const carPrice = computed(() => route.query.price || '')

function buyNow() {
  if (!carName.value) {
    return
  }
  purchased.value = true
}
</script>

<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card v-if="carName">
          <v-img :src="carImage" height="320" cover />
          <v-card-title>{{ carBrand }} - {{ carName }}</v-card-title>
          <v-card-subtitle>
            Price: ksh{{ carPrice }}
          </v-card-subtitle>
          <v-card-text>
            {{ carDescription }}
          </v-card-text>
          <v-card-actions>
            <v-btn color="success" @click="buyNow">Buy now</v-btn>
            <v-spacer />
            <v-btn text @click="router.back()">Back to cars</v-btn>
          </v-card-actions>
        </v-card>

        <div v-else class="text-center">
          <h2>No car selected</h2>
          <p>Please pick a car from the Cars page before buying.</p>
          <v-btn color="primary" @click="router.push({ name: 'Cars' })">Go to Cars</v-btn>
        </div>

        <v-alert v-if="purchased" type="success" class="mt-4">
          Success! You have purchased {{ carBrand }} - {{ carName }}.
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
</template>
