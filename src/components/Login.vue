
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import {useAuth} from '../services/auth'

const router = useRouter();
const { login, loading, error } = useAuth()

const rules = {
    required: value => !!value || 'Required.',
    min: v => v.length >= 8 || 'Min 8 characters',
    emailMatch: () => ('The email and password you have entered do not match'),//if my backend login fails
}

const show1 = ref(false)
const email = ref(null)
const password = ref(null)

async function handleLogin(){
  if(!email.value || !password.value){
    console.error('Email and password are required')
    return //stops the handleLogin function if either of the values is empty
  }
   
  try{
    await login({
        email:email.value,
        password:password.value,
    })

    // Redirect after successful login
    router.push('/').then(() => {
        router.go(0); // Reloads the current route
    });
  } catch (err) {
    // Error is already handled by the auth service
    console.error('Login failed', err)
  }
  
}



</script>
<template>
    <v-container fill-height class="d-flex align-center justify-center" >
        <v-row class="justify-center">
            <v-col md="6">
                <v-card min-height="500px" >
                    <v-row class="text-center">
                        <v-col>
                            <img src="/logo.png" alt="Bookings Logo" class="logo"  height="100%" width="20%"/>
                        </v-col>
                    </v-row>
                    <v-card-item class="text-title-medium font-weight-semibold font-italic">
                        <v-card-title class="text-center">Welcome back to bookings</v-card-title>
                    </v-card-item>
                    <v-spacer></v-spacer>
                    <v-card-text>
                        <v-row>
                            <v-col md="12">
                                <v-text-field :rules="[rules.required]" v-model="email" variant="outlined" label="Email" prepend-inner-icon="mdi-email"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="12">
                                <v-text-field
                                v-model="password"
                                :append-inner-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                                :rules="[rules.required, rules.min]"
                                :type="show1 ? 'text' : 'password'"
                                counter
                                @click:append-inner="show1 = !show1"
                                 variant="outlined" 
                                 label="password"
                                 prepend-inner-icon="mdi-lock"
                                 ></v-text-field>
                            </v-col>
                        </v-row>
                    </v-card-text>
                    <v-card-actions class="justify-center">
                    <v-btn elevation="4" color="secondary" @click="handleLogin">Login</v-btn>
                </v-card-actions>
                <v-spacer></v-spacer>
                <v-row>
                    <v-col class="text-center">
                        <div>New to Bookings ?<router-link to="Register">Register now</router-link></div> 
                    </v-col>
                </v-row>
                </v-card>
            </v-col>    
        </v-row>  
   </v-container>
</template>