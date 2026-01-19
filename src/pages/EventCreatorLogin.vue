<template>
  <div class="login-page">
    <!-- Main Content -->
    <div class="login-content">
      <div class="container">
        <div class="login-wrapper">
          <div class="login-card">
            <div class="login-header-section">
              <h1 class="login-title">Login Event Creator</h1>
              <p class="login-subtitle">Masuk ke dashboard lu buat kelola event</p>
            </div>

            <form @submit.prevent="handleLogin" class="login-form">
              <div class="form-group">
                <label>Email</label>
                <input
                  type="email"
                  v-model="loginData.email"
                  placeholder="email@example.com"
                  required
                  class="form-input"
                />
              </div>

              <div class="form-group">
                <label>Password</label>
                <input
                  type="password"
                  v-model="loginData.password"
                  placeholder="Masukin password lu"
                  required
                  class="form-input"
                />
              </div>

              <div class="form-options">
                <label class="remember-me">
                  <input type="checkbox" v-model="loginData.rememberMe" />
                  <span>Inget saya</span>
                </label>
                <a href="#" class="forgot-password">Lupa password?</a>
              </div>

              <button type="submit" class="btn-login" :disabled="isLoggingIn">
                <span v-if="!isLoggingIn">Gas Masuk!</span>
                <span v-else>Lagi masuk...</span>
              </button>

              <div class="divider">
                <span>atau</span>
              </div>

              <button type="button" class="btn-google">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Login dengan Google
              </button>

              <p class="form-footer">
                Belum punya akun? <router-link to="/event-creator/register" class="link">Daftar di sini</router-link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useLoading } from '../composables/useLoading'

const router = useRouter()
const { showLoading, hideLoading } = useLoading()

const isLoggingIn = ref(false)

const loginData = ref({
  email: '',
  password: '',
  rememberMe: false
})

function handleLogin() {
  if (isLoggingIn.value) return

  isLoggingIn.value = true
  showLoading('Lagi masuk...')

  // Simulate API call
  setTimeout(() => {
    hideLoading()
    isLoggingIn.value = false
    
    // Redirect to dashboard (to be created)
    router.push('/event-creator/dashboard')
  }, 1500)
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background-color: var(--off-white);
  background-image: 
    radial-gradient(circle at 2px 2px, rgba(0, 0, 0, 0.05) 1px, transparent 0);
  background-size: 40px 40px;
}

/* Main Content */
.login-content {
  padding: 80px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 200px);
}

.container {
  max-width: 500px;
  width: 100%;
}

.login-wrapper {
  width: 100%;
}

.login-card {
  background-color: var(--white);
  border: 4px solid var(--black);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 8px 8px 0 var(--pastel-pink);
}

.login-header-section {
  text-align: center;
  margin-bottom: 32px;
}

.login-title {
  font-family: 'Kalam', cursive;
  font-size: 42px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 8px;
}

.login-subtitle {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: var(--dark-gray);
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  color: var(--black);
}

.form-input {
  padding: 14px 16px;
  border: 3px solid var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  background-color: var(--white);
  color: var(--black);
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--pastel-orange);
  box-shadow: 0 0 0 4px rgba(255, 184, 140, 0.3);
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--black);
  cursor: pointer;
}

.remember-me input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--pastel-orange);
}

.forgot-password {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--pastel-orange);
  text-decoration: underline;
  font-weight: 600;
  transition: color 0.3s ease;
}

.forgot-password:hover {
  color: var(--accent-orange);
}

.btn-login {
  padding: 18px 32px;
  background-color: var(--pastel-green);
  color: var(--black);
  border: 4px solid var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 4px 4px 0 var(--pastel-blue);
  width: 100%;
  margin-top: 8px;
}

.btn-login:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 6px 6px 0 var(--pastel-blue);
}

.btn-login:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 20px 0;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--dark-gray);
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 2px dashed var(--black);
}

.divider span {
  padding: 0 16px;
}

.btn-google {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 14px 32px;
  background-color: var(--white);
  color: var(--black);
  border: 3px solid var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 3px 3px 0 var(--pastel-blue);
  width: 100%;
}

.btn-google:hover {
  transform: translateY(-2px);
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.form-footer {
  text-align: center;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--dark-gray);
  margin-top: 8px;
}

.link {
  color: var(--pastel-orange);
  text-decoration: underline;
  font-weight: 700;
  transition: color 0.3s ease;
}

.link:hover {
  color: var(--accent-orange);
}
</style>
