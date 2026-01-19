<template>
  <div class="checkout-page" v-if="event">
    <!-- Main Content -->
    <div class="checkout-content">
      <div class="container">
        <div class="checkout-grid">
          <!-- Left Panel -->
          <div class="left-panel">
            <!-- Checkout Header -->
            <div class="checkout-header-section">
              <h1 class="checkout-title">CHECKOUT</h1>
              <p class="checkout-subtitle">Gas nonton, yuk!</p>
            </div>

            <!-- Progress Bar -->
            <div class="progress-section">
              <div class="progress-label">STEP 2/3</div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: 66%"></div>
              </div>
              <div class="progress-steps">
                <span class="step completed">DETAILS</span>
                <span class="step active">PAYMENT</span>
                <span class="step">CONFIRMATION</span>
              </div>
            </div>

            <!-- Timer -->
            <div class="timer-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span class="timer-label">GRAB 'EM FAST!</span>
              <div class="timer-display">{{ timer }}</div>
            </div>

            <!-- 1. Your Identity -->
            <div class="form-section">
              <div class="section-header">
                <div class="section-icon icon-orange">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <h2 class="section-title">1. YOUR IDENTITY</h2>
              </div>
              <div class="form-fields">
                <div class="form-group">
                  <label>FULL NAME</label>
                  <input
                    type="text"
                    v-model="formData.fullName"
                    placeholder="Enter your full name"
                    class="form-input"
                  />
                </div>
                <div class="form-group">
                  <label>EMAIL ADDRESS</label>
                  <input
                    type="email"
                    v-model="formData.email"
                    placeholder="Enter your email"
                    class="form-input"
                  />
                </div>
              </div>
            </div>

            <!-- 2. Pick Your Payment -->
            <div class="form-section">
              <div class="section-header">
                <div class="section-icon icon-purple">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
                <h2 class="section-title">2. PICK YOUR PAYMENT</h2>
              </div>

              <!-- QRIS / Instant Payment -->
              <div class="payment-group">
                <h3 class="payment-group-title">QRIS / INSTANT PAYMENT</h3>
                <div class="payment-options">
                  <div
                    v-for="method in instantPayments"
                    :key="method.id"
                    :class="['payment-option', { active: selectedPayment === method.id }]"
                    @click="selectPayment(method.id)"
                  >
                    <div class="payment-logo">{{ method.logo }}</div>
                    <div class="payment-name">{{ method.name }}</div>
                    <div v-if="selectedPayment === method.id" class="payment-check">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Bank Transfer -->
              <div class="payment-group">
                <h3 class="payment-group-title">BANK TRANSFER</h3>
                <div class="bank-options">
                  <div
                    v-for="bank in bankTransfers"
                    :key="bank.id"
                    :class="['bank-option', { active: selectedPayment === bank.id }]"
                    @click="selectPayment(bank.id)"
                  >
                    <div class="bank-logo">{{ bank.logo }}</div>
                    <div class="bank-name">{{ bank.name }}</div>
                    <div class="bank-radio">
                      <div :class="['radio-circle', { checked: selectedPayment === bank.id }]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Panel: Order Summary -->
          <div class="right-panel">
            <div class="order-summary">
              <!-- Event Details -->
              <div class="event-summary-card">
                <div class="event-star">⭐</div>
                <h3 class="event-summary-title">{{ event.title }}</h3>
                <div class="event-summary-image">
                  <img :src="event.image" :alt="event.title" />
                </div>
                <div class="event-summary-meta">
                  <div class="meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <span>{{ formatDateLong(event.date) }}</span>
                  </div>
                  <div class="meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>{{ event.location }}</span>
                  </div>
                </div>
              </div>

              <!-- Selected Pass -->
              <div class="selected-pass-card">
                <div class="pass-info">
                  <div class="pass-label">SELECTED PASS</div>
                  <div class="pass-details">{{ getSelectedPassName() }} (x{{ totalQuantity }})</div>
                </div>
                <div class="pass-price">{{ formatPrice(getSelectedPassPrice(), { prefix: 'Rp ', useDot: true }) }}</div>
              </div>

              <!-- Price Breakdown -->
              <div class="price-breakdown">
                <div class="price-row">
                  <span>SUBTOTAL</span>
                  <span class="price-blue">{{ formatPrice(subtotal, { prefix: 'Rp ', useDot: true }) }}</span>
                </div>
                <div class="price-row">
                  <span>SERVICE FEE</span>
                  <span class="price-pink">{{ formatPrice(serviceFee, { prefix: 'Rp ', useDot: true }) }}</span>
                </div>
                <div class="price-row">
                  <span>TAX (11%)</span>
                  <span class="price-orange">{{ formatPrice(tax, { prefix: 'Rp ', useDot: true }) }}</span>
                </div>
                <div class="price-divider"></div>
                <div class="price-row total-row">
                  <span>TOTAL AMOUNT</span>
                  <span class="total-amount">{{ formatPrice(grandTotal, { prefix: 'Rp ', useDot: true }) }}</span>
                </div>
              </div>

              <!-- Confirm Payment Button -->
              <button class="btn-confirm" @click="confirmPayment" :disabled="!canProceed">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polyline>
                </svg>
                CONFIRM PAYMENT
              </button>

              <!-- Security Info -->
              <div class="security-info">
                <div class="security-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <span>AMAN & TERJAMIN</span>
                </div>
                <div class="security-icons">
                  <div class="security-icon"></div>
                  <div class="security-icon"></div>
                  <div class="security-icon"></div>
                </div>
              </div>

              <!-- Promo Code -->
              <div class="promo-section">
                <div class="promo-icon">🏷️</div>
                <div class="promo-content">
                <div class="promo-label">ADA KODE PROMO?</div>
                <a href="#" class="promo-link" @click.prevent="showPromoInput = !showPromoInput">
                  Masukin kode di sini
                </a>
                  <input
                    v-if="showPromoInput"
                    type="text"
                    v-model="promoCode"
                    placeholder="Enter promo code"
                    class="promo-input"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="checkout-footer">
      <div class="footer-dots">
        <span class="dot dot-pink"></span>
        <span class="dot dot-green"></span>
        <span class="dot dot-yellow"></span>
        <span class="dot dot-blue"></span>
      </div>
      <p class="footer-text">© 2024 NIKETS. LICENSED & AUTHORIZED TICKETING. JAKARTA, INDONESIA.</p>
    </footer>
  </div>
  <div v-else class="not-found">
    <h2>Event not found</h2>
    <router-link to="/explore" class="btn">Back to Explore</router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEventsStore } from '../stores/events'
import { useLoading } from '../composables/useLoading'
import { formatDateLong, formatPrice } from '../utils/formatters'

const route = useRoute()
const router = useRouter()
const eventsStore = useEventsStore()
const { showLoading, hideLoading } = useLoading()

const event = computed(() => {
  const eventId = parseInt(route.params.id)
  return eventsStore.events.find(e => e.id === eventId)
})

const formData = ref({
  fullName: 'Aditya Wijaya',
  email: 'aditya.w@example.com'
})

const selectedPayment = ref('qris')
const showPromoInput = ref(false)
const promoCode = ref('')
const timer = ref('14:59')

const instantPayments = [
  { id: 'qris', name: 'QRIS', logo: 'QR' },
  { id: 'gopay', name: 'GOPAY', logo: 'GP' },
  { id: 'shopeepay', name: 'SHOPEEPAY', logo: 'SP' }
]

const bankTransfers = [
  { id: 'bca', name: 'BCA VIRTUAL ACCOUNT', logo: 'BCA' },
  { id: 'mandiri', name: 'MANDIRI VIRTUAL ACCOUNT', logo: 'MDR' }
]

// Get cart data from route query or store
const cartItems = computed(() => {
  // In a real app, this would come from a cart store
  return [
    { name: 'DAILY FESTIVAL', price: 1200000, quantity: 2 }
  ]
})

const totalQuantity = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
})

const subtotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const serviceFee = computed(() => {
  return 25000
})

const tax = computed(() => {
  return Math.round(subtotal.value * 0.11)
})

const grandTotal = computed(() => {
  return subtotal.value + serviceFee.value + tax.value
})

const canProceed = computed(() => {
  return formData.value.fullName && formData.value.email && selectedPayment.value
})

let timerInterval = null

onMounted(async () => {
  showLoading('Loading checkout...')
  await new Promise(resolve => setTimeout(resolve, 500))
  hideLoading()

  // Start countdown timer
  let minutes = 14
  let seconds = 59
  timerInterval = setInterval(() => {
    seconds--
    if (seconds < 0) {
      minutes--
      seconds = 59
    }
    if (minutes < 0) {
      minutes = 14
      seconds = 59
    }
    timer.value = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
  }, 1000)
})

onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval)
  }
})

function selectPayment(paymentId) {
  selectedPayment.value = paymentId
}

function getSelectedPassName() {
  if (cartItems.value.length > 0) {
    return cartItems.value[0].name
  }
  return 'DAILY FESTIVAL'
}

function getSelectedPassPrice() {
  if (cartItems.value.length > 0) {
    return cartItems.value[0].price * cartItems.value[0].quantity
  }
  return 2400000
}

function confirmPayment() {
  if (!canProceed.value) return
  
  // Navigate to success page
  router.push({
    name: 'CheckoutSuccess',
    params: { id: event.value.id },
    query: {
      orderId: `NK-${Date.now()}`,
      email: formData.value.email
    }
  })
}
</script>

<style scoped>
.checkout-page {
  min-height: 100vh;
  background-color: var(--off-white);
}

/* Main Content */
.checkout-content {
  padding: 60px 20px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.checkout-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
}

/* Left Panel */
.left-panel {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.checkout-header-section {
  margin-bottom: 8px;
}

.checkout-title {
  font-family: 'Kalam', cursive;
  font-size: 48px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 8px;
}

.checkout-subtitle {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  color: var(--dark-gray);
}

.progress-section {
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.progress-label {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 12px;
}

.progress-bar {
  height: 12px;
  background-color: var(--light-gray);
  border: 2px solid var(--black);
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 16px;
}

.progress-fill {
  height: 100%;
  background-color: var(--pastel-green);
  border-radius: 6px;
  transition: width 0.3s ease;
}

.progress-steps {
  display: flex;
  justify-content: space-between;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
}

.step {
  color: var(--dark-gray);
}

.step.completed {
  color: var(--pastel-green);
}

.step.active {
  color: var(--black);
  font-weight: 700;
}

.timer-box {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background-color: var(--white);
  border: 2px dashed var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
}

.timer-label {
  font-size: 16px;
  font-weight: 700;
  color: var(--black);
  flex: 1;
}

.timer-display {
  font-size: 24px;
  font-weight: 700;
  color: var(--pastel-orange);
  font-variant-numeric: tabular-nums;
}

.form-section {
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 4px 4px 0 var(--pastel-pink);
}

.section-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.section-icon {
  width: 48px;
  height: 48px;
  border: 3px solid var(--black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
  flex-shrink: 0;
}

.icon-orange {
  background-color: var(--pastel-orange);
}

.icon-purple {
  background-color: var(--pastel-purple);
}

.section-title {
  font-family: 'Kalam', cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--black);
}

.form-fields {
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
  text-transform: uppercase;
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

.payment-group {
  margin-bottom: 32px;
}

.payment-group:last-child {
  margin-bottom: 0;
}

.payment-group-title {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 16px;
}

.payment-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.payment-option {
  position: relative;
  padding: 20px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.payment-option:hover {
  transform: translateY(-2px);
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.payment-option.active {
  background-color: var(--pastel-green);
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.payment-logo {
  font-family: 'Kalam', cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 8px;
}

.payment-name {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
  color: var(--black);
}

.payment-check {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 32px;
  height: 32px;
  background-color: var(--pastel-green);
  border: 3px solid var(--black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
}

.bank-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bank-option {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.bank-option:hover {
  transform: translateX(4px);
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.bank-option.active {
  background-color: var(--pastel-cream);
}

.bank-logo {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--black);
  min-width: 60px;
}

.bank-name {
  flex: 1;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  color: var(--black);
}

.bank-radio {
  width: 24px;
  height: 24px;
  border: 3px solid var(--black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radio-circle {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: transparent;
  transition: background-color 0.3s ease;
}

.radio-circle.checked {
  background-color: var(--pastel-green);
}

/* Right Panel */
.right-panel {
  position: sticky;
  top: 20px;
  height: fit-content;
}

.order-summary {
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 6px 6px 0 var(--pastel-orange);
}

.event-summary-card {
  position: relative;
  background-color: var(--dark-gray);
  border: 3px solid var(--black);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  overflow: hidden;
}

.event-star {
  position: absolute;
  top: 12px;
  right: 12px;
  font-size: 24px;
}

.event-summary-title {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 12px;
  line-height: 1.3;
}

.event-summary-image {
  width: 100%;
  height: 120px;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 12px;
  opacity: 0.6;
}

.event-summary-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.event-summary-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
}

.meta-item svg {
  color: var(--pastel-yellow);
  flex-shrink: 0;
}

.selected-pass-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: var(--pastel-green);
  border: 3px solid var(--black);
  border-radius: 12px;
  margin-bottom: 20px;
}

.pass-label {
  font-family: 'Kalam', cursive;
  font-size: 12px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 4px;
  text-transform: uppercase;
}

.pass-details {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  color: var(--black);
}

.pass-price {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--black);
}

.price-breakdown {
  margin-bottom: 24px;
}

.price-row {
  display: flex;
  justify-content: space-between;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  margin-bottom: 12px;
}

.price-row span:first-child {
  color: var(--black);
  font-weight: 600;
}

.price-blue {
  color: var(--pastel-blue);
  font-weight: 700;
}

.price-pink {
  color: var(--pastel-pink);
  font-weight: 700;
}

.price-orange {
  color: var(--pastel-orange);
  font-weight: 700;
}

.price-divider {
  height: 2px;
  background-color: var(--black);
  margin: 16px 0;
}

.total-row {
  font-size: 24px;
  font-weight: 700;
  margin-top: 8px;
}

.total-amount {
  font-size: 32px;
  color: var(--black);
}

.btn-confirm {
  width: 100%;
  padding: 18px;
  background-color: var(--pastel-green);
  color: var(--white);
  border: 4px solid var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 20px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
  transition: all 0.3s ease;
}

.btn-confirm:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 6px 6px 0 var(--pastel-blue);
}

.btn-confirm:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.security-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 12px;
  background-color: var(--pastel-cream);
  border-radius: 8px;
}

.security-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  color: var(--black);
}

.security-badge svg {
  color: var(--pastel-green);
}

.security-icons {
  display: flex;
  gap: 8px;
}

.security-icon {
  width: 32px;
  height: 32px;
  background-color: var(--dark-gray);
  border-radius: 4px;
}

.promo-section {
  display: flex;
  gap: 16px;
  padding: 16px;
  background-color: var(--pastel-yellow);
  border: 3px solid var(--black);
  border-radius: 12px;
}

.promo-icon {
  font-size: 32px;
  flex-shrink: 0;
}

.promo-content {
  flex: 1;
}

.promo-label {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 4px;
}

.promo-link {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: var(--pastel-blue);
  text-decoration: underline;
  cursor: pointer;
}

.promo-input {
  margin-top: 8px;
  padding: 10px 12px;
  border: 2px solid var(--black);
  border-radius: 8px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  width: 100%;
}

.checkout-footer {
  background-color: var(--white);
  border-top: 3px solid var(--black);
  padding: 40px 20px;
  text-align: center;
}

.footer-dots {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 16px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid var(--black);
}

.dot-pink {
  background-color: var(--pastel-pink);
}

.dot-green {
  background-color: var(--pastel-green);
}

.dot-yellow {
  background-color: var(--pastel-yellow);
}

.dot-blue {
  background-color: var(--pastel-blue);
}

.footer-text {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--dark-gray);
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 24px;
}

.not-found h2 {
  font-family: 'Kalam', cursive;
  font-size: 32px;
  color: var(--black);
}

@media (max-width: 1024px) {
  .checkout-grid {
    grid-template-columns: 1fr;
  }
  
  .right-panel {
    position: static;
  }
  
  .payment-options {
    grid-template-columns: 1fr;
  }
}
</style>
