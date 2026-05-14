<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const cars = [
  {
    id: 'toyota-supra',
    name: 'Toyota Landcruser',
    brand: 'Toyota',
    image: 'square4.png',
    price: 20000,
    description: 'Experience legendary Toyota reliability with premium comfort and cutting-edge technology. Perfect for confident, worry-free journeys.',
  },
  {
    id: 'toyota-camry',
    name: 'Toyota Camry',
    brand: 'Toyota',
    image: 'https://images.pexels.com/photos/28688908/pexels-photo-28688908.jpeg',
    price: 5000,
    description: 'Smooth, sophisticated driving in the Toyota Camry. Experience premium comfort, advanced safety features, and fuel efficiency that impresses.',
  },
  {
    id: 'toyota-performance',
    name: 'Toyota Performance Car',
    brand: 'Toyota',
    image: 'https://images.pexels.com/photos/29028107/pexels-photo-29028107.jpeg',
    price: 10000,
    description: 'Unleash your inner speed demon! Toyota performance delivers thrilling acceleration, precision handling, and pure driving excitement.',
  },
  {
    id: 'bmw-x5',
    name: 'BMW X5',
    brand: 'BMW',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
    price: 15000,
    description: 'Dominate the road with BMW X5 luxury! Spacious elegance meets powerful performance. Perfect for families who demand the extraordinary.',
  },
  {
    id: 'bmw-3series',
    name: 'BMW 3 Series',
    brand: 'BMW',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
    price: 25000,
    description: 'BMW 3 Series: The ultimate driving machine for everyday excellence. Precision engineering, dynamic handling, and uncompromising luxury await.',
  },
  {
    id: 'mercedes-gclass',
    name: 'Mercedes G-Class',
    brand: 'Mercedes-Benz',
    image: 'https://images.pexels.com/photos/33303838/pexels-photo-33303838.jpeg',
    price: 22000,
    description: 'Mercedes G-Class: The legendary G-Wagon! Conquer any terrain with unmatched off-road prowess and timeless luxury.',
  },
  {
    id: 'mercedes-Cclass',
    name: 'Mercedes C-Class',
    brand: 'Mercedes-Benz',
    image: 'https://images.pexels.com/photos/17241886/pexels-photo-17241886.jpeg',
    price: 170000,
    description: 'Elevate your drive with Mercedes C-Class! Sophisticated design, cutting-edge technology, and effortless performance.',
  },
  {
    id: 'mercedes-Sclass',
    name: 'Mercedes S-Class',
    brand: 'Mercedes-Benz',
    image: 'https://images.pexels.com/photos/14165943/pexels-photo-14165943.jpeg',
    price: 24000,
    description: 'Mercedes S-Class: The pinnacle of automotive excellence. Experience ultimate comfort, prestige, and innovation.',
  },
  {
    id: 'subaru-impreza',
    name: 'Subaru Impreza',
    brand: 'Subaru',
    image: 'https://images.pexels.com/photos/7549105/pexels-photo-7549105.jpeg',
    price: 9500,
    description: 'Subaru Impreza: Fun, reliable, and ready for anything! Sporty performance meets practical design.',
  },
  {
    id: 'subaru-wrx',
    name: 'Subaru WRX',
    brand: 'Subaru',
    image: 'https://images.pexels.com/photos/16728010/pexels-photo-16728010.jpeg',
    price: 13000,
    description: 'Subaru WRX: Unleash the beast! Turbocharged power, AWD grip, and track-ready performance.',
  },
  {
    id: 'subaru-crosstrek',
    name: 'Subaru Crosstrek',
    brand: 'Subaru',
    image: 'https://images.pexels.com/photos/14297597/pexels-photo-14297597.jpeg',
    price: 10500,
    description: 'Subaru Crosstrek: Urban adventure awaits! Stylish crossover with unbeatable all-weather capability and modern comfort features.',
  },
]

function goToBook(car) {
  router.push({
    name: 'Book',
    query: {
      name: car.name,
      brand: car.brand,
      image: car.image,
      description: car.description,
      price: car.price,
    },
  })
}
</script>

<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4">Available Cars</h1>
        <p>Choose a car and click Book now to reserve it.</p>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="4" v-for="car in cars" :key="car.id">
        <v-card height="100%">
          <v-img :src="car.image" height="220" cover />
          <v-card-title>{{ car.brand }} - {{ car.name }}</v-card-title>
          <v-card-subtitle>
            Price: ksh{{ car.price }}
          </v-card-subtitle>
          <v-card-text>{{ car.description }}</v-card-text>
          <v-card-actions>
            <v-btn color="primary" variant="text" @click="goToBook(car)">
              Book now
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
