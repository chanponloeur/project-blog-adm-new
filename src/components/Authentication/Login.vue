<template>
    <section class="login">
        <div class="login-container">
            <div class="login-header">
                <h2>Welcome Back</h2>
                <p>Please login to your account</p>
            </div>

            <form @submit.prevent="login()">
                <div class="mb-3">
                    <BaseInput @input="validateEmail()" v-model="email" type="text" :error="errors.email"
                        id="email-input" placeholder="Enter your email" label="Email Address" />
                </div>

                <div class="mb-3 position-relative">
                    <BaseInput @input="validatePassword()" v-model="password" :type="showPass ? 'text' : 'password'"
                        :error="errors.password" id="password-input" placeholder="Enter your password"
                        label="Password" />
                    <i class="bi" :class="showPass ? 'bi-eye-slash' : 'bi-eye'" @click="showPass = !showPass"
                        style="cursor: pointer; position: absolute; right: 10px; top: 75%; transform: translateY(-50%);"></i>
                </div>

                <div class="form-check mb-3">
                    <input class="form-check-input" type="checkbox" id="remember">
                    <label class="form-check-label" for="remember">
                        Remember me
                    </label>
                </div>

                <BaseButton @click="login()" :isLoading="Isloading" type="button" variant="success" class="btn-login">
                    <span>{{ Isloading ? 'Loading...' : 'Login' }}</span>
                    <i class="bi bi-door-open"></i>
                </BaseButton>

                <div class="forgot-password">
                    <a href="#" onclick="return false;">Forgot Password?</a>
                </div>
            </form>
        </div>
    </section>
</template>

<script setup>

import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import router from '@/router'
import { useRequiredValidator } from '@/composables/useRequiredValidator'


const authStore = useAuthStore()
const email = ref('')
const password = ref('')
const showPass = ref(false)
const Isloading = ref(false)
const { errors, validateField } = useRequiredValidator()

const validateEmail = () => validateField('email', email.value, 'Email is required')

const validatePassword = () =>  validateField('password', password.value, 'Password is required')


const validateForm = () => {
    let isValid = true
    if (!validateEmail() || !validatePassword()) {
        isValid = false
    }
    return isValid
}

const loginForm = async () => {
    alert('login')
    if (!validateForm()) {
        return
    }

    try {
        Isloading.value = true
        await authStore.login(
            {
                email: email.value,
                password: password.value
            }
        )
        router.push({ name: 'dashboard' })
    } catch (err) {
        console.log(err);
    } finally {
        Isloading.value = false
    }
}

</script>

<style scoped>
.login {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.login-container {
    background: white;
    border-radius: 15px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    padding: 40px;
    width: 100%;
    max-width: 600px;
}

.login-header {
    text-align: center;
    margin-bottom: 30px;
}

.login-header h2 {
    color: #333;
    font-weight: 700;
    margin-bottom: 10px;
}

.login-header p {
    color: #666;
    font-size: 14px;
}

.form-label {
    font-weight: 600;
    color: #333;
    margin-bottom: 8px;
}

.form-control {
    border-radius: 8px;
    padding: 12px 15px;
    border: 1px solid #ddd;
    transition: all 0.3s ease;
}

.form-control:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.btn-login {
    /* background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); */
    border: none;
    border-radius: 8px;
    padding: 12px;
    font-weight: 600;
    width: 100%;
    margin-top: 20px;
    transition: transform 0.2s ease;
}

.btn-login:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

.forgot-password {
    text-align: right;
    margin-top: 10px;
}

.forgot-password a {
    color: #667eea;
    text-decoration: none;
    font-size: 14px;
}

.forgot-password a:hover {
    text-decoration: underline;
}
</style>