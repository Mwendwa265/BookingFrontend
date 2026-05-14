<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToCars = () => {
  router.push('/Cars')
}
const goToPackages = () => {
  router.push('/Packages')
}

</script>
<template>
    <v-container >
        <v-row >
            <v-col class="text-center">
                <div class="text-title-large font-weight-regular font-italic ">Rent cars and explore various tour destinations in Kenya</div>
            </v-col>
        </v-row>
    </v-container>

    <v-container max-width="100%" >
        <v-row>
            <v-carousel hide-delimiters= true>
                <v-carousel-item src="land1.jpg" cover></v-carousel-item>
                <v-carousel-item src="land2.jpg" cover></v-carousel-item>
                <v-carousel-item src="land3.jpg" cover></v-carousel-item>
            </v-carousel>
        </v-row>
    </v-container>
    <v-container min-height="100px">
        <v-row class="text-start">
            <v-col>
                <div class="text-title-large font-weight-regular font-italic" >Our services</div>
            </v-col>
        </v-row>

        <v-row>
            <v-col md="4">
                <v-card>
                    <v-img 
                    src="square1.jpg" cover 
                    >
                    <v-card-title >Self-Drive or chauffeur-driven</v-card-title>
                    </v-img>
                    <v-card-text>Enjoy top brands like Toyota, BMW,Nissan and Mercedes-Benz, available for self-drive or chauffeur-driven </v-card-text>
                    <v-btn @click="goToCars" text="Explore"></v-btn>                    
                </v-card>
            </v-col>

            <v-col md="4">
                <v-card>
                    <v-img 
                    src="square3.jpg" cover 
                    >
                    <v-card-title>Tour packages</v-card-title>
                    </v-img>
                    <v-card-text>Discover exciting travel packages tailored to your budget and preferences.</v-card-text>
                    <v-btn @click="goToPackages" text="Explore"></v-btn>                    
                </v-card>
            </v-col>

        </v-row>
    </v-container>
</template>