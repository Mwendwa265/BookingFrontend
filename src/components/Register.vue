<script setup>
</script>
<template>
    <v-container fill-height class="d flex align-center justify-center" >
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
                                <v-text-field variant="outlined" label="Name" prepend-inner-icon="mdi-account"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="12">
                                <v-text-field variant="outlined" label="Email" prepend-inner-icon="mdi-email"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="12">
                                <v-text-field variant="outlined" label="Password" prepend-inner-icon="mdi-lock"></v-text-field>
                            </v-col>
                        </v-row>
                         <v-row>
                            <v-col md="12">
                                <v-text-field variant="outlined" label="Phone" prepend-inner-icon="mdi-phone"></v-text-field>
                            </v-col>
                        </v-row>
                    </v-card-text>
                    <v-card-actions class="justify-center">
                    <v-btn elevation="4" color="secondary">Register</v-btn>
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
   </v-container>
</template>