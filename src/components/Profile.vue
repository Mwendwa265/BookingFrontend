<script setup>
const userDetails = JSON.parse(localStorage.getItem('user')) 
</script>
<template>
   <v-container width="50%" style="background-color: #CFD0D6;"class="mt-10 p-10" >
     <v-row>
        <v-col md="12">
            <v-card>
                <v-img src="square5.jpg" class="h-50" cover 
                  width="fit"
                ></v-img>
                <v-card-title>{{ userDetails.name }}</v-card-title>
                <v-card-text>{{ userDetails.email}}</v-card-text>
                <v-card-text>{{ userDetails.phone }}</v-card-text>
            </v-card>
        </v-col>
     </v-row>
   </v-container>
</template>