<script setup>
import { ref, onMounted} from 'vue'
import api  from '../services/api';


const token = localStorage.getItem('authToken');
const error = ref('')
const loading = ref(false)
const tab = ref(false)
const showAddUserDialog = ref(false)
const showEditUserDialog = ref(false)
const showAddVehicleDialog = ref(false)
const showEditVehicleDialog = ref(false)
const showAddBookingsDialog = ref(false)
const showEditBookingsDialog = ref(false)


const rules = {
    required: value => !!value || 'Required.',
    min: v => v.length >= 8 || 'Min 8 characters',
    //price per day
    decimal8_2: v => /^(\d{1,6})(\.\d{2})$/.test(v) || 'Must be a number with up to 8 digits and 2 decimals',
    //total price
    decimal10_2: v => /^(\d{8})(\.\d{2})$/.test(v) || 'Must be a number with exactly 10 digits total and 2 decimals',
}

//user
const users = ref(null)
const name = ref(null)
const email = ref(null)
const password = ref(null)
const phone = ref(null)
const role_id = ref(null)
const userRole = ref(null)
const userIdNo = ref(null)

async function fetchUsers() {
    try{
        await api.get('getUsers', { headers: {'Authorization': `Bearer ${token}`}})
        .then(function (response){
            if(response.data){
                users.value = response.data
            }
        })
    }catch (err) {
        error.value = err.response?.data?.message || 'Fetching data failed'
        throw err
    }   
}
 //add user
 async function addUser(){
    const formData = new FormData()
    formData.append('name', name.value);
    formData.append('email',email.value);
    formData.append('password',password.value);
    formData.append('phone', phone.value);
    formData.append('role_id', role_id.value);

    try{
        await api.post('saveUsers', formData, {headers:{'Authorization':`Bearer ${token}`}})
        .then(function (response){
            error.value=''
            loading.value=false
            close()
            fetchUsers();
        })
    }catch (err) {
        error.value = err.response?.data?.message  || 'Creating user failed'
        throw err
    }
 }
 //edit user
 function editUser(data){
userIdNo.value = data.id
userRole.value = data.role_id
name.value = data.name
email.value = data.email
phone.value = data.phone
showEditUserDialog.value = true
 }
 //update/edit
 async function updateUser() {
  const formData = new FormData()
    formData.append('name', name.value);
    formData.append('email',email.value);
    formData.append('password',password.value);
    formData.append('phone', phone.value);
    formData.append('role_id', role_id.value);

    
    try{
        await api.put('updateUser/'+ userIdNo.value, formData,
            {headers:{'Authorization':`Bearer ${token}`}})
            .then(function (response){
                error.value=''
                loading.value=false 
                close()
                fetchUsers()
            })
        
    }catch (err){
        error.value = err.response?.data?.message || 'Editing data failed'
       console.error(err);
    }
 }

 //vehicle
const vehicles = ref(null)
const brand = ref(null)
const type = ref(null)
const model = ref(null)
const number_plate = ref(null)
const price_per_day = ref(null)
const availability_status = ref(null)
const vehicleId = ref(null)

async function fetchVehicles(){
    try{
        await api.get('getVehicles', {headers:{'Authorization':`Bearer ${token}`}})
            .then(function (response){
               if(response.data){
                vehicles.value = response.data
               }
            })    
    }catch (err) {
        error.value = err.response?.data?.message || 'Fetching data failed'
        throw err
    }
}

//add vehicle
async function addVehicle(){
    const formData = new FormData()
    formData.append('brand', brand.value);
    formData.append('type',type.value);
    formData.append('model',model.value);
    formData.append('number_plate', number_plate.value);
    formData.append('price_per_day', price_per_day.value);
    formData.append('availability_status', availability_status.value);

    try{
        await api.post('saveVehicles', formData, {headers:{'Authorization':`Bearer ${token}`}})
        .then(function (response){
            error.value=''
            loading.value=false
            close()
            fetchVehicles();
        })
    }catch (err) {
        error.value = err.response?.data?.message  || 'Creating vehicle failed'
        throw err
    }   
}

//edit & update vehicle
function editVehicle(data){
brand.value = data.brand
type.value = data.type
model.value = data.model
number_plate.value = data.number_plate
price_per_day.value = data.price_per_day
availability_status.value = data.availability_status
vehicleId.value = data.id

}
async function updateVehicle() {
    const formData = new FormData()
    formData.append('brand', brand.value);
    formData.append('type',type.value);
    formData.append('model',model.value);
    formData.append('number_plate', number_plate.value);
    formData.append('price_per_day', price_per_day.value);
    formData.append('availability_status', availability_status.value);
 
    try{
        await api.put('updateVehicle/'+ vehicleId.value, formData, 
        {headers:{'Authorization':`Bearer ${token}`}})
        .then(function (response){
            error.value=''
            loading.value=false
            close()
            fetchVehicles();
        })
    }catch (err) {
        error.value = err.response?.data?.message  || 'Updating vehicle failed'
        console.error(err);
    }
    
}

//bookings
const bookings = ref(null)
const user_id = ref(null)
const vehicle_id = ref(null)
const start_date = ref(null)
const end_date = ref(null)
const status = ref(null)
const total_price = ref(null)
const bookingId = ref(null)

async function fetchBookings(){
  try{
        await api.get('getBookings', {headers:{'Authorization':`Bearer ${token}`}})
            .then(function (response){
               if(response.data){
                bookings.value = response.data
               }
            })    
    }catch (err) {
        error.value = err.response?.data?.message || 'Fetching data failed'
        throw err
    }
}

//add bookings
async function addBookings(){
    const formData = new FormData()
    formData.append('user_id', user_id.value);
    formData.append('vehicle_id',vehicle_id.value);
    formData.append('start_date',start_date.value);
    formData.append('end_date', end_date.value);
    formData.append('status', status.value);
    formData.append('total_price', total_price.value);

    try{
        await api.post('saveBookings', formData, {headers:{'Authorization':`Bearer ${token}`}})
        .then(function (response){
            error.value=''
            loading.value=false
            close()
            fetchBookings();
        })
    }catch (err) {
        error.value = err.response?.data?.message  || 'Creating bookings failed'
        throw err
    }   
}
//edit user
function editBookings(data){
user_id.value = data.user_id
vehicle_id.value = data.vehicle_id
start_date.value = data.start_date
end_date.value = data.end_date
status.value = data.status
total_price.value = data.total_price
bookingId.value = data.id
}
async function updateBookings() {
    const formData = new FormData()
    formData.append('user_id', user_id.value);
    formData.append('vehicle_id',vehicle_id.value);
    formData.append('start_date',start_date.value);
    formData.append('end_date', end_date.value);
    formData.append('status', status.value);
    formData.append('total_price', total_price.value);
    try{
        await api.put('updateBooking/'+ bookingId.value, formData, 
        {headers:{'Authorization':`Bearer ${token}`}})
        .then(function (response){
            error.value=''
            loading.value=false
            close()
            fetchBookings();
        })
    }catch (err) {
        error.value = err.response?.data?.message  || 'Updating vehicle failed'
        console.error(err);
    }
    
}
 function close(){
    //dialogs
    showAddUserDialog.value = false
    showEditUserDialog.value = false
    showAddVehicleDialog.value = false
    showEditVehicleDialog.value = false
    showAddBookingsDialog.value = false
    showEditBookingsDialog.value = false

    
    //users 
    name.value = null
    email.value = null
    phone.value = null
    userRole.value = null
    password.value = null
    role_id.value = null

    //vehicles
    brand.value = null
    type.value = null
    model.value =null
    number_plate.value = null
    price_per_day.value = null
    availability_status.value = null
    
    // bookings
    user_id.value = null
    vehicle_id.value = null
    start_date.value = null
    end_date.value = null
    status.value = null
    total_price.value = null

 }

 onMounted(() =>{
    fetchUsers();
    fetchVehicles();
    fetchBookings();
 })
</script>
<template>
    <v-container>
            <v-card>
            <v-tabs v-model="tab" align-tabs="center" color="primary" >
                <v-tab :value="1">Users</v-tab>
                <v-tab :value="2">Vehicle</v-tab>
                <v-tab :value="3">Bookings</v-tab>
            </v-tabs>

            <v-tabs-window v-model="tab">
                <!-- Users -->
                <v-tabs-window-item :value="1">
                    <div v-if="users == null||users == undefined||Object.keys(users).length == 0" align="center">
                        <v-row>
                            <v-col cols="12" md="6" sm="12" >
                                <div class="text-h6">No users found</div>
                            </v-col>
                            <v-col cols="12" md="6" sm="12" >
                                <v-btn class="ma-2" color="blue-darken-2" icon="mdi-plus" @click="showAddUserDialog = true"></v-btn>
                            </v-col>
                        </v-row>
                    </div>
                    <div v-else>
                        <v-container>
                            <v-row>
                                <v-col cols="12" md="12" sm="12" align="right">
                                    <v-btn class="ma-2" color="blue-darken-2" icon="mdi-plus" @click="showAddUserDialog = true"></v-btn>
                                </v-col>
                            </v-row>
                        <v-row>
                        <v-col>
                            <v-table class="border">
                                <thead>
                                    <tr>
                                        <th class="text-left"> Name </th>
                                        <th class="text-left"> Email </th>
                                        <th class="text-left"> Phone </th>
                                        <th class="text-left"> role </th>                   
                                        <th class="text-center" colspan="3"> Action </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="item in users" :key="item.id" >
                                        <td>{{ item.name }}</td>
                                        <td>{{ item.email }}</td>
                                        <td>{{ item.phone }}</td>
                                        <td v-if="item.deleted_at == null">
                                            <v-btn color="success" size="small" @click="changeRole(item)"><v-icon icon="mdi-pencil" ></v-icon> Change Role</v-btn>
                                        </td>
                                        <td v-if="item.deleted_at == null">
                                            <v-btn color="primary" size="small" @click="editUser(item)"><v-icon icon="mdi-pencil" ></v-icon> Edit User</v-btn>
                                        </td>
                                        <td v-if="item.deleted_at == null">
                                                <v-btn color="error" size="small"><v-icon icon="mdi-account-cancel" ></v-icon> Deactivate</v-btn>
                                        </td>
                                        <td colspan="3" v-if="item.deleted_at !== null" align="center">
                                            <v-btn color="warning" size="small"><v-icon icon="mdi-account-check" ></v-icon> Activate</v-btn>
                                        </td>
                                    </tr>
                                </tbody>
                            </v-table>
                        </v-col>
                    </v-row>
                        </v-container>
                    </div>
                </v-tabs-window-item>

                <!-- Vehicle -->
                <v-tabs-window-item :value="2">
                    <div v-if="vehicles==null ||vehicles==undefined || Object.keys(vehicles).length == 0" align="center">
                        <v-row>
                            <v-col cols="12" md="6" sm="12" >
                                <div class="text-h6">No vehicle found</div>
                            </v-col>
                            <v-col cols="12" md="6" sm="12" >
                                <v-btn class="ma-2" color="blue-darken-2" icon="mdi-plus" @click="showAddVehicleDialog = true"></v-btn>
                            </v-col>
                        </v-row>
                    </div>
                    <div v-else>
                        <v-container>
                             <v-row>
                                <v-col cols="12" md="6" sm="12" align="right">
                                <v-btn class="ma-2" color="blue-darken-2" icon="mdi-plus" @click="showAddVehicleDialog = true"></v-btn>
                            </v-col>
                            </v-row>
                             <v-row>
                                <v-col>
                                    <v-table class="border">
                                        <thead>
                                            <tr>
                                                <th class="text-left"> Brand </th>
                                                <th class="text-left"> Type </th>
                                                <th class="text-left"> Model </th>
                                                <th class="text-left"> Number plate </th> 
                                                <th class="text-left"> price per day </th>   
                                                <th class="text-left"> availability status </th>                                      
                                                <th class="text-center" colspan="3"> Action </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="item in vehicles" :key="item.id" >
                                                <td>{{ item.brand }}</td>
                                                <td>{{ item.type }}</td>
                                                <td>{{ item.model }}</td>
                                                <td>{{ item.number_plate }}</td>
                                                <td>{{ item.price_per_day }}</td>
                                                <td>{{ item.availability_status }}</td>
                                                <td v-if="item.deleted_at == null">
                                                    <v-btn color="primary" size="small" @click="editVehicle(item)"><v-icon icon="mdi-pencil" ></v-icon> Edit Vehicle</v-btn>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </v-table>
                                </v-col>
                            </v-row>
                        </v-container>
                    </div>
                </v-tabs-window-item>

                <!-- Bookings -->
                 <v-tabs-window-item :value="3">
                    <div v-if="bookings==null ||bookings==undefined || Object.keys(bookings).length == 0" align="center">
                        <v-row>
                            <v-col cols="12" md="6" sm="12" >
                                <div class="text-h6">No bookings found</div>
                            </v-col>
                            <v-col cols="12" md="6" sm="12" >
                                <v-btn class="ma-2" color="blue-darken-2" icon="mdi-plus" @click="showAddBookingsDialog = true"></v-btn>
                            </v-col>
                        </v-row>
                    </div>
                    <div v-else>
                        <v-container>
                            <v-row>
                                <v-col cols="12" md="6" sm="12" align="right">
                                <v-btn class="ma-2" color="blue-darken-2" icon="mdi-plus" @click="showAddBookingsDialog = true"></v-btn>
                            </v-col>
                            </v-row>
                             <v-row>
                                <v-col>
                                    <v-table class="border">
                                        <thead>
                                            <tr>
                                                <th class="text-left"> user_id </th>
                                                <th class="text-left"> vehicle_id </th>
                                                <th class="text-left"> start_date </th>
                                                <th class="text-left"> end_date </th>
                                                <th class="text-left"> status </th>
                                                <th class="text-left"> total price </th>
                                                <th class="text-center" colspan="3"> Action </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="item in equipment" :key="item.id" >
                                                <td>{{ item.user_id }}</td>
                                                <td>{{ item.vehicle_id }}</td>
                                                <td>{{ item.start_date }}</td>
                                                <td>{{ item.end_date }}</td>
                                                <td>{{ item.status }}</td>
                                                <td>{{ item.total_price }}</td>
                                                <td v-if="item.deleted_at == null">
                                                    <v-btn color="primary" size="small" @click="editBookings(item)"><v-icon icon="mdi-pencil" ></v-icon> Edit Booking</v-btn>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </v-table>
                                </v-col>
                            </v-row>
                        </v-container>
                    </div>
                </v-tabs-window-item>
            </v-tabs-window>
        </v-card>
    </v-container>
            <!-- Add User Dialog -->
            <v-dialog v-model="showAddUserDialog" max-width="600">
                <v-form @submit.prevent >
                    <v-card>
                        <v-card-title class="pa-6">
                        <v-row>
                                Add User
                                <v-spacer></v-spacer>
                                <v-btn class="ma-2" color="blue-darken-2" icon="mdi-close" @click="close();"></v-btn>
                            </v-row>
                        </v-card-title>
                        <v-card-text>
                            <v-row>
                                <v-col md="6">
                                    <v-text-field label=" Name" v-model="name" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                            </v-row>  
                             <v-row>
                                <v-col md="6">
                                    <v-text-field label="Email" v-model="email" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                                <v-col md="6">
                                    <v-text-field label="Phone Number" v-model="phone" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                            </v-row>
                            <v-row>
                                <v-col cols="12" md="2" sm="6" > Role: </v-col>
                                <v-col cols="12" md="10" sm="6">
                                    <v-radio-group v-model="userRole" :rules="[rules.required]" inline>
                                        <v-radio label="Admin" value="1"></v-radio>
                                        <v-radio label="User" value="4"></v-radio>
                                    </v-radio-group>
                                </v-col>
                            </v-row>
                        </v-card-text>
                        <v-card-actions>
                            <v-spacer></v-spacer>
                            <v-btn text="Close" variant="plain" @click="close()" ></v-btn>
                            <v-btn color="primary"  text="Save" variant="tonal" @click="addUser()" ></v-btn>
                        </v-card-actions>
                    </v-card>
                </v-form>
            </v-dialog>

            <!-- Add Vehicle Dialog -->
            <v-dialog v-model="showAddVehicleDialog" max-width="600">
                <v-form @submit.prevent >
                    <v-card>
                        <v-card-title class="pa-6">
                        <v-row>
                                Add Vehicle
                                <v-spacer></v-spacer>
                                <v-btn class="ma-2" color="blue-darken-2" icon="mdi-close" @click="close();"></v-btn>
                            </v-row>
                        </v-card-title>
                        <v-card-text>
                            <v-row>
                                <v-col md="6">
                                    <v-text-field label=" Brand" v-model="brand" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                            </v-row>  
                             <v-row>
                                <v-col md="6">
                                    <v-text-field label="Type" v-model="type" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                                <v-col md="6">
                                    <v-text-field label="Model" v-model="model" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                                <v-col md="6">
                                    <v-text-field label="Price per day" v-model="price_per_day" required :rules="[rules.required , rules.decimal8_2]"></v-text-field>
                                </v-col>
                                <v-col md="6">
                                    <v-text-field label="Availability status" v-model="availability_status" required :rules="[rules.required ]"></v-text-field>
                                </v-col>
                            </v-row>
                        </v-card-text>
                        <v-card-actions>
                            <v-spacer></v-spacer>
                            <v-btn text="Close" variant="plain" @click="close()" ></v-btn>
                            <v-btn color="primary"  text="Save" variant="tonal" @click="addVehicle()" ></v-btn>
                        </v-card-actions>
                    </v-card>
                </v-form>
            </v-dialog>

            <!-- Add Booking Dialog -->
            <v-dialog v-model="showAddBookingsDialog" max-width="600">
                <v-form @submit.prevent >
                    <v-card>
                        <v-card-title class="pa-6">
                        <v-row>
                                Add Booking
                                <v-spacer></v-spacer>
                                <v-btn class="ma-2" color="blue-darken-2" icon="mdi-close" @click="close();"></v-btn>
                            </v-row>
                        </v-card-title>
                        <v-card-text>
                            <v-row>
                                <v-col md="6">
                                    <v-text-field label=" User_id" v-model="user_id" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                                <v-col md="6">
                                    <v-text-field label=" Vehicle_id" v-model="vehicle_id" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                            </v-row>  
                             <v-row>
                                <v-col md="6">
                                    <v-text-field label="Start date" v-model="start_date" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                                <v-col md="6">
                                    <v-text-field label="End date" v-model="end_date" required :rules="[rules.required]"></v-text-field>
                                </v-col>
                                <v-col md="6">
                                    <v-text-field label="Total price " v-model="total_price" required :rules="[rules.required , rules.decimal10_2]"></v-text-field>
                                </v-col>
                                <v-col md="6">
                                    <v-text-field label="Availability status" v-model="availability_status" required :rules="[rules.required ]"></v-text-field>
                                </v-col>
                            </v-row>
                        </v-card-text>
                        <v-card-actions>
                            <v-spacer></v-spacer>
                            <v-btn text="Close" variant="plain" @click="close()" ></v-btn>
                            <v-btn color="primary"  text="Save" variant="tonal" @click="addBookings()" ></v-btn>
                        </v-card-actions>
                    </v-card>
                </v-form>
            </v-dialog>
   
</template>