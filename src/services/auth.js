import { ref , computed } from 'vue';
import api from './api';

const user = ref(JSON.parse(localStorage.getItem('user')) || null)
const loading = ref(false)
const error = ref(null)
const isAdmin = ref(localStorage.getItem('isAdmin') === 'true')

export function useAuth(){
    const isAuthenticated = computed(() => !!user.value)

    // Login
    async function login(credentials) {
        loading.value = true
        error.value = null

        try {
        // validate if user has email and password
        if (!credentials.email || !credentials.password) {
            throw new Error('Email and password are required')
        }

        const response = await api.post('login', credentials) //important line,connects backend and frontend
        const { token, user: userData } = response.data

        console.log(response.data) // just for debugging

        if (token && userData) {
            user.value = userData
            isAdmin.value = user.value.role == 1

            console.log(user.value)

            localStorage.setItem("authToken", token);
            localStorage.setItem("user", JSON.stringify(user.value));
            localStorage.setItem("isAdmin", isAdmin.value);

            return response
        } else {
            throw new Error('Invalid response format from server')
        }

        } catch (err) {
            error.value = err.response?.data?.message || err.message || 'Login failed'
            throw err
        } finally {
            loading.value = false
        }
    }

    // Register
    async function register(formData) {
        loading.value = true
        error.value = null
        try {
             const response = await api.post('register', formData)
             const { token, user: userData } = response.data
            if (token && userData) {
                user.value = userData
                isAdmin.value = userData.role == 1
                localStorage.setItem("authToken", token);
                localStorage.setItem("user", JSON.stringify(user.value));
                localStorage.setItem("isAdmin", isAdmin.value);

                return response
            } else {
                throw new Error('Invalid response format from server')
            }
        } catch (err) {
            error.value = err.response?.data?.message || 'Registration failed'
            throw err
        } finally {
            loading.value = false
        }
    }

    // Logout
    function logout() {
        user.value = null
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
        localStorage.removeItem("isAdmin");
    }
    return {
        user,
        loading,
        error,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
    }
}