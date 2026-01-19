<template>
  <div class="ticket-selection-page" v-if="event">
    <!-- Main Event Info -->
    <div class="event-info-section">
      <div class="container">
        <div class="event-info-content">
          <div class="event-info-left">
            <div class="event-badge">JAKARTA 2024</div>
            <h1 class="event-title">
              <span class="title-main">{{ event.title }}</span>
              <span class="title-accent">STAGE</span>
            </h1>
            <div class="event-meta">
              <div class="meta-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>{{ event.location }}</span>
              </div>
              <div class="meta-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span>{{ formatDateRange(event.date) }}</span>
              </div>
            </div>
          </div>
          <button class="btn-venue-map">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            VENUE MAP
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
      <div class="container">
        <div class="content-grid">
          <!-- Left Column: Choose Your Vibe -->
          <div class="left-column">
            <div class="section-header">
              <div class="step-number">1</div>
              <h2 class="section-title">CHOOSE YOUR VIBE</h2>
            </div>

            <div class="ticket-options">
              <div
                v-for="(ticket, index) in ticketTypes"
                :key="index"
                :class="['ticket-card', `ticket-${ticket.color}`]"
              >
                <div class="ticket-badge" :class="`badge-${ticket.badgeColor}`">
                  {{ ticket.badge }}
                </div>
                <div class="ticket-content">
                  <div class="ticket-image">
                    <img :src="ticket.image" :alt="ticket.name" />
                  </div>
                  <div class="ticket-info">
                    <h3 class="ticket-name">{{ ticket.name }}</h3>
                    <div class="ticket-price-large">{{ formatPrice(ticket.price, { prefix: 'IDR ' }) }}</div>
                    <p class="ticket-description">{{ ticket.description }}</p>
                    <div class="ticket-status">
                      <div class="status-info">
                        <span class="status-text">{{ ticket.statusText }}</span>
                        <span class="status-percent">{{ ticket.soldPercent }}% SOLD</span>
                      </div>
                      <div class="status-bar">
                        <div
                          class="status-fill"
                          :class="`fill-${ticket.badgeColor}`"
                          :style="{ width: ticket.soldPercent + '%' }"
                        ></div>
                      </div>
                    </div>
                    <div class="quantity-selector">
                      <button
                        class="qty-btn"
                        @click="decreaseQuantity(index)"
                        :disabled="ticket.quantity === 0"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        class="qty-input"
                        v-model.number="ticket.quantity"
                        min="0"
                        @change="updateQuantity(index, $event.target.value)"
                      />
                      <button class="qty-btn" @click="increaseQuantity(index)">+</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Total Ticket -->
          <div class="right-column">
            <div class="total-card">
              <h3 class="total-title">TOTAL TICKET</h3>
              <div class="total-items">
                <div
                  v-for="(item, index) in cartItems"
                  :key="index"
                  class="total-item"
                >
                  <div class="item-name">{{ item.name }}</div>
                  <div class="item-details">
                    <div class="item-quantity">{{ item.quantity }}x{{ formatPrice(item.price, { prefix: 'IDR ' }) }}</div>
                    <div class="item-total">{{ formatPrice(item.total, { prefix: 'IDR ' }) }}</div>
                  </div>
                </div>
              </div>
              <div class="total-divider"></div>
              <div class="total-row">
                <span>Subtotal</span>
                <span>{{ formatPrice(subtotal, { prefix: 'IDR ' }) }}</span>
              </div>
              <div class="total-row">
                <span>Tax & Fees</span>
                <span>{{ formatPrice(taxAndFees, { prefix: 'IDR ' }) }}</span>
              </div>
              <div class="total-row total-grand">
                <span>GRAND TOTAL</span>
                <span class="grand-total">{{ formatPrice(grandTotal, { prefix: 'IDR ' }) }}</span>
              </div>
              <button class="btn-checkout" @click="goToCheckout">
                GO TO CHECKOUT →
              </button>
              <div class="protection-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>Tiket resmi NIKETS, terjamin aman. Nggak ada biaya tersembunyi. Happy Pesta!</span>
              </div>
            </div>

            <!-- Promo Alert -->
            <div class="promo-card">
              <div class="promo-icon">⚡</div>
              <div class="promo-content">
                <div class="promo-title">PROMO ALERT!</div>
                <div class="promo-text">Pakai kode PESTA24 dapet bandana gratis di venue!</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="page-footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <div class="footer-logo">
              <div class="logo-icon">★</div>
              <h2 class="logo-text">NIKETS</h2>
            </div>
            <p class="footer-tagline">
              Platform tiket konser buat Gen Z. Fun, cepat, nggak ribet, anti kaku.
            </p>
            <div class="social-icons">
              <div class="social-icon" style="background-color: var(--pastel-purple)">P</div>
              <div class="social-icon" style="background-color: var(--pastel-orange)">↗</div>
              <div class="social-icon" style="background-color: var(--pastel-blue)">📷</div>
            </div>
          </div>
          <div class="footer-section">
            <h4 class="footer-heading" style="color: var(--pastel-blue)">NAVIGATE</h4>
            <ul class="footer-links">
              <li><a href="#">Ticket FAQ</a></li>
              <li><a href="#">How to Get There</a></li>
              <li><a href="#">Forbidden Items</a></li>
              <li><a href="#">Terms & Privacy</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4 class="footer-heading" style="color: var(--pastel-orange)">CONTACT</h4>
            <ul class="footer-contact">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>halo@nikets.id</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>+62 812-N-IKETS</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="footer-copyright">
          NIKETS 2024. EVERYONE IS INVITED! © ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  </div>
  <div v-else class="not-found">
    <h2>Event not found</h2>
    <router-link to="/explore" class="btn">Back to Explore</router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEventsStore } from '../stores/events'
import { useLoading } from '../composables/useLoading'
import { formatDateRange, formatPrice } from '../utils/formatters'

const route = useRoute()
const router = useRouter()
const eventsStore = useEventsStore()
const { showLoading, hideLoading } = useLoading()

const event = computed(() => {
  const eventId = parseInt(route.params.id)
  return eventsStore.events.find(e => e.id === eventId)
})

const ticketTypes = ref([
  {
    name: 'PESTA VIP LOUNGE',
    price: 3500000,
    description: 'Front row access, private air-con lounge, unlimited cold brews, dan exclusive NIKETS merch pack.',
    badge: 'ULTRA EXCLUSIVE',
    badgeColor: 'yellow',
    statusText: 'ALMOST FULL!',
    soldPercent: 85,
    color: 'purple',
    quantity: 0,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=200&h=150&fit=crop'
  },
  {
    name: 'DAILY FESTIVAL',
    price: 1200000,
    description: 'The ultimate mosh pit experience. Be in the heart of the crowd and feel every beat.',
    badge: 'HOT CHOICE',
    badgeColor: 'orange',
    statusText: 'HURRY UP!',
    soldPercent: 40,
    color: 'teal',
    quantity: 0,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=200&h=150&fit=crop'
  },
  {
    name: 'TRIBUNE EAST',
    price: 800000,
    description: 'Duduk nyaman dengan view panggung 360° dan atmosfer stadion yang penuh.',
    badge: 'BEST VIEW',
    badgeColor: 'yellow',
    statusText: 'PLENTY LEFT',
    soldPercent: 15,
    color: 'orange',
    quantity: 0,
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=200&h=150&fit=crop'
  }
])

const cartItems = computed(() => {
  return ticketTypes.value
    .filter(ticket => ticket.quantity > 0)
    .map(ticket => ({
      name: ticket.name,
      price: ticket.price,
      quantity: ticket.quantity,
      total: ticket.price * ticket.quantity
    }))
})

const totalQuantity = computed(() => {
  return ticketTypes.value.reduce((sum, ticket) => sum + ticket.quantity, 0)
})

const subtotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.total, 0)
})

const taxAndFees = computed(() => {
  return Math.round(subtotal.value * 0.1) // 10% tax and fees
})

const grandTotal = computed(() => {
  return subtotal.value + taxAndFees.value
})

onMounted(async () => {
  showLoading('Loading tickets...')
  await new Promise(resolve => setTimeout(resolve, 600))
  hideLoading()
})

function increaseQuantity(index) {
  ticketTypes.value[index].quantity++
}

function decreaseQuantity(index) {
  if (ticketTypes.value[index].quantity > 0) {
    ticketTypes.value[index].quantity--
  }
}

function updateQuantity(index, value) {
  const qty = parseInt(value) || 0
  ticketTypes.value[index].quantity = Math.max(0, qty)
}

function goToCheckout() {
  if (totalQuantity.value === 0) {
    alert('Please select at least one ticket!')
    return
  }
  // Navigate to checkout page
  router.push({
    name: 'Checkout',
    params: { id: event.value.id }
  })
}
</script>

<style scoped>
.ticket-selection-page {
  min-height: 100vh;
  background-color: var(--pastel-yellow);
  background-image: 
    radial-gradient(circle at 2px 2px, rgba(0, 0, 0, 0.08) 1px, transparent 0);
  background-size: 30px 30px;
}

/* Event Info Section */
.event-info-section {
  padding: 40px 20px;
  background-color: var(--white);
  border-bottom: 4px solid var(--black);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.event-info-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 30px;
  flex-wrap: wrap;
}

.event-info-left {
  flex: 1;
}

.event-badge {
  display: inline-block;
  padding: 8px 16px;
  background-color: var(--pastel-purple);
  color: var(--white);
  border: 3px solid var(--black);
  border-radius: 8px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 16px;
  box-shadow: 3px 3px 0 var(--pastel-orange);
}

.event-title {
  font-family: 'Kalam', cursive;
  font-size: 64px;
  font-weight: 700;
  margin-bottom: 24px;
  line-height: 1.2;
}

.title-main {
  color: var(--black);
}

.title-accent {
  color: var(--pastel-pink);
}

.event-meta {
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 600;
}

.meta-item:first-child {
  color: var(--pastel-green);
}

.meta-item:last-child {
  color: var(--pastel-orange);
}

.meta-item svg {
  flex-shrink: 0;
}

.btn-venue-map {
  padding: 16px 24px;
  background-color: var(--pastel-yellow);
  color: var(--black);
  border: 3px solid var(--black);
  border-radius: 10px;
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 4px 4px 0 var(--pastel-orange);
  transition: all 0.3s ease;
}

.btn-venue-map:hover {
  transform: translateY(-2px);
  box-shadow: 6px 6px 0 var(--pastel-orange);
}

/* Main Content */
.main-content {
  padding: 60px 20px;
}

.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
}

/* Left Column */
.left-column {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.step-number {
  width: 60px;
  height: 60px;
  background-color: var(--pastel-pink);
  border: 4px solid var(--black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Kalam', cursive;
  font-size: 32px;
  font-weight: 700;
  color: var(--black);
  box-shadow: 4px 4px 0 var(--pastel-purple);
}

.section-title {
  font-family: 'Kalam', cursive;
  font-size: 36px;
  font-weight: 700;
  color: var(--black);
  text-transform: uppercase;
}

.ticket-options {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.ticket-card {
  background-color: var(--white);
  border: 4px solid var(--black);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 6px 6px 0 var(--pastel-blue);
  position: relative;
  overflow: hidden;
}

.ticket-purple {
  background: linear-gradient(135deg, var(--pastel-purple), var(--pastel-lavender));
}

.ticket-teal {
  background: linear-gradient(135deg, var(--pastel-mint), var(--pastel-blue));
}

.ticket-orange {
  background: linear-gradient(135deg, var(--pastel-orange), var(--pastel-peach));
}

.ticket-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 6px 12px;
  border: 2px solid var(--black);
  border-radius: 6px;
  font-family: 'Kalam', cursive;
  font-size: 12px;
  font-weight: 700;
  color: var(--black);
  z-index: 2;
}

.badge-yellow {
  background-color: var(--pastel-yellow);
}

.badge-orange {
  background-color: var(--pastel-orange);
}

.ticket-content {
  display: flex;
  gap: 20px;
}

.ticket-image {
  width: 200px;
  height: 150px;
  border: 3px solid var(--black);
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.ticket-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%);
}

.ticket-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ticket-name {
  font-family: 'Kalam', cursive;
  font-size: 28px;
  font-weight: 700;
  color: var(--white);
  text-shadow: 2px 2px 0 var(--black);
}

.ticket-price-large {
  font-family: 'Kalam', cursive;
  font-size: 36px;
  font-weight: 700;
  color: var(--white);
  text-shadow: 2px 2px 0 var(--black);
}

.ticket-description {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  line-height: 1.6;
  color: var(--black);
  background-color: rgba(255, 255, 255, 0.9);
  padding: 12px;
  border-radius: 8px;
  border: 2px solid var(--black);
}

.ticket-status {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.status-info {
  display: flex;
  justify-content: space-between;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  color: var(--black);
}

.status-bar {
  height: 12px;
  background-color: rgba(255, 255, 255, 0.5);
  border: 2px solid var(--black);
  border-radius: 6px;
  overflow: hidden;
}

.status-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.fill-yellow {
  background-color: var(--pastel-yellow);
}

.fill-orange {
  background-color: var(--pastel-orange);
}

.fill-blue {
  background-color: var(--pastel-blue);
}

.quantity-selector {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  justify-content: flex-end;
}

.qty-btn {
  width: 40px;
  height: 40px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 8px;
  font-family: 'Kalam', cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--black);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.qty-btn:hover:not(:disabled) {
  background-color: var(--pastel-yellow);
  transform: scale(1.1);
}

.qty-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.qty-input {
  width: 60px;
  height: 40px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 8px;
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  color: var(--black);
}

/* Right Column */
.right-column {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.total-card {
  background-color: var(--white);
  border: 4px solid var(--black);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 6px 6px 0 var(--pastel-pink);
}

.total-title {
  font-family: 'Kalam', cursive;
  font-size: 28px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 20px;
  text-transform: uppercase;
}

.total-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 20px;
}

.total-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-name {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  color: var(--black);
}

.item-details {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.item-quantity {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--dark-gray);
}

.item-total {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  color: var(--pastel-green);
}

.total-divider {
  height: 2px;
  background: repeating-linear-gradient(
    90deg,
    var(--black) 0px,
    var(--black) 8px,
    transparent 8px,
    transparent 16px
  );
  margin: 20px 0;
}

.total-row {
  display: flex;
  justify-content: space-between;
  font-family: 'Kalam', cursive;
  font-size: 18px;
  margin-bottom: 12px;
}

.total-row span:first-child {
  color: var(--black);
}

.total-row span:last-child {
  color: var(--black);
  font-weight: 600;
}

.total-grand {
  font-size: 24px;
  font-weight: 700;
  margin-top: 8px;
  padding-top: 16px;
  border-top: 3px solid var(--black);
}

.grand-total {
  color: var(--pastel-pink);
  font-size: 32px;
}

.btn-checkout {
  width: 100%;
  padding: 18px;
  background-color: var(--pastel-yellow);
  color: var(--black);
  border: 4px solid var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 20px;
  box-shadow: 4px 4px 0 var(--pastel-orange);
  transition: all 0.3s ease;
}

.btn-checkout:hover {
  transform: translateY(-2px);
  box-shadow: 6px 6px 0 var(--pastel-orange);
}

.protection-badge {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background-color: var(--white);
  border: 2px dashed var(--black);
  border-radius: 10px;
  margin-top: 16px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--black);
}

.protection-badge svg {
  color: var(--pastel-green);
  flex-shrink: 0;
}

.promo-card {
  background-color: var(--pastel-pink);
  border: 4px solid var(--black);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 6px 6px 0 var(--pastel-purple);
  display: flex;
  gap: 16px;
}

.promo-icon {
  font-size: 32px;
  flex-shrink: 0;
}

.promo-content {
  flex: 1;
}

.promo-title {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 8px;
  text-shadow: 2px 2px 0 var(--black);
}

.promo-text {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: var(--black);
  line-height: 1.5;
}

/* Footer */
.page-footer {
  background-color: var(--dark-gray);
  border-top: 4px solid var(--black);
  padding: 60px 20px 30px;
  margin-top: 80px;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

.footer-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.footer-logo .logo-icon {
  font-size: 32px;
  color: var(--pastel-green);
}

.footer-logo .logo-text {
  font-size: 32px;
  color: var(--white);
}

.footer-tagline {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin-bottom: 16px;
}

.social-icons {
  display: flex;
  gap: 12px;
}

.social-icon {
  width: 48px;
  height: 48px;
  border: 3px solid var(--black);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--white);
  cursor: pointer;
  transition: transform 0.3s ease;
}

.social-icon:hover {
  transform: scale(1.1);
}

.footer-heading {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 12px;
  text-transform: uppercase;
}

.footer-links {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-links a {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: var(--white);
}

.footer-contact {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-contact li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
}

.footer-contact svg {
  color: var(--pastel-orange);
  flex-shrink: 0;
}

.footer-copyright {
  text-align: center;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  padding-top: 30px;
  border-top: 2px solid rgba(255, 255, 255, 0.2);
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
  .content-grid {
    grid-template-columns: 1fr;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .event-title {
    font-size: 42px;
  }
  
  .ticket-content {
    flex-direction: column;
  }
  
  .ticket-image {
    width: 100%;
    height: 200px;
  }
}
</style>
