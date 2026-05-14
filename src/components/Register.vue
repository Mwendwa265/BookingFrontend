<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/services/auth';

const {register , loading , error} = useAuth();
const router = useRouter();
const rules = {
    required: value => {
        if(!value) return 'Required'
        if(value.trim() !== value)return 'field must not contain leading or trailling spaces'
    },
    min: v => v.length >= 8 || 'Min 8 characters',
    emailFomat: v => {
        if(!v) return 'Email field is required'
        if(v.trim() !== v)return 'Email must not contain leading or trailling spaces'
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(v) || 'Invalid Email format.'
    },
    phoneFormat:v => {
        const regex = /^(?:\+254|254|0)(7|1)\d{8}$/;
        return regex.text(v) || 'Invalid phone format'
    },
    passwordMatch: () => password === confirmPassword || `The passwords you entered don't match`,
}

const show1 = ref(false)
const show1confirm = ref(false)

// models
const name = ref(null)
const email = ref(null)
const password = ref(null)
const confirmPassword = ref(null)
const phone = ref('')

const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')



const Register = async () => {

  loading.value = true;
  error.value = "";

  const formData = new FormData();
  formData.append("name", name.value );
  formData.append("email", email.value);
  formData.append("phone", phone.value);
  formData.append("password", password.value);
  formData.append("role_id", 2);

  try {
    await register(formData)

    //snackbar success
    snackbarMessage.value = 'Registration successful'
    snackbarColor.value = 'success'
    snackbar.value = true
   
    // Redirect after successful signup
    router.push('/').then(() => {
        router.go(0); // Reloads the current route
    });
  } catch (err) {
    // Error is already handled by the auth service
    snackbarMessage.value = 'Registration Failed'
    snackbarColor.value = 'error'
    snackbar.value = true

    console.error('Registration failed', err)
  }
};

</script>
<template>
    <v-container fill-height class="d-flex align-center justify-center" >
        <v-row class="justify-center">
            <v-col md="6">
                <v-card min-height="700px" >
                    <v-row class="text-center">
                        <v-col>
                            <img src="/logo.png" alt="Bookings Logo" class="logo"  height="100%" width="20%"/>
                        </v-col>
                    </v-row>
                    <v-card-item class="text-title-medium font-weight-semibold font-italic">
                        <v-card-title class="text-center">Welcome  to bookings</v-card-title>
                    </v-card-item>
                    <v-spacer></v-spacer>
                    <v-card-text>
                         <v-row>
                            <v-col md="12">
                                <v-text-field v-model="name" :rules="[rules.required]" variant="outlined" label="Name" prepend-inner-icon="mdi-account"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="12">
                                <v-text-field v-model="email" :rules="[rules.emailFomat]" variant="outlined" label="Email" prepend-inner-icon="mdi-email"></v-text-field>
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
                                label="Password" 
                                prepend-inner-icon="mdi-lock"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="12">
                                <v-text-field 
                                v-model="confirmPassword" 
                                :append-inner-icon="show1confirm ? 'mdi-eye' : 'mdi-eye-off'"
                                :rules="[rules.required, rules.min]"
                                :type="show1confirm ? 'text' : 'password'"
                                counter
                                @click:append-inner="show1confirm = !show1confirm"
                                variant="outlined" 
                                label="Confirm password" 
                                prepend-inner-icon="mdi-lock-check"></v-text-field>
                            </v-col>
                        </v-row>
                         <v-row>
                            <v-col md="12">
                                <v-text-field v-model="phone" :rules="[rules.required , rules.phoneFormat]" variant="outlined" label="Phone" prepend-inner-icon="mdi-phone"></v-text-field>
                            </v-col>
                        </v-row>
                    </v-card-text>
                    <v-card-actions class="justify-center">
                    <v-btn elevation="4" color="secondary" @click="Register">Register</v-btn>
                </v-card-actions>
                <v-spacer></v-spacer>
                <v-row>
                    <v-col class="text-center">
                        <div>Already have an account ?<router-link to="Login">Login now</router-link></div> 
                    </v-col>
                </v-row>
                
                </v-card>
            </v-col>    
        </v-row>  
        <v-spacer></v-spacer>
        <v-snackbar
            v-model="snackbar"
            :color="snackbarColor"
            timeout="5000"
            location="bottom"
            >
            {{ snackbarMessage }}
            </v-snackbar>
   </v-container>
 
</template>