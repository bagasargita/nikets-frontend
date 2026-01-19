<template>
  <div class="success-page">
    <!-- Order Confirmation Banner -->
    <div class="confirmation-banner">
      <div class="banner-content">
        <h1 class="banner-title">ORDER BERHASIL!</h1>
            <div class="email-confirmation">
              Cek email lu ya: {{ orderEmail }}
            </div>
      </div>
    </div>

    <!-- Ticket Information -->
    <div class="ticket-section">
      <div class="container">
        <div class="ticket-grid">
          <!-- Left Column: Artist Image -->
          <div class="ticket-column ticket-pink">
            <div class="artist-frame">
              <div class="artist-image">
                <div class="artist-placeholder">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
              </div>
              <div class="artist-label">{{ event?.style }} TOUR</div>
              <div class="exclusive-banner">NIKETS EXCLUSIVE</div>
              <div class="ticket-id">ID: {{ orderId }}</div>
            </div>
          </div>

          <!-- Middle Column: Event Details -->
          <div class="ticket-column ticket-white">
            <div class="event-label">INDONESIA'S BIGGEST FESTIVAL</div>
            <h2 class="event-title">{{ event?.title }}</h2>
            <div class="event-details-grid">
              <div class="detail-item">
                <div class="detail-label">KAPAN?</div>
                <div class="detail-value">{{ formatEventDate(event?.date) }} • 20:00</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">DIMANA?</div>
                <div class="detail-value">{{ event?.location }}</div>
              </div>
            </div>
            <div class="ticket-class">
              <div class="class-label">KELAS</div>
              <div class="class-value">{{ getTicketClass() }}</div>
            </div>
            <div class="ticket-access">
              <div class="access-label">AKSES</div>
              <div class="access-value">ALL STAGES</div>
            </div>
            <div class="divider-line"></div>
            <div class="motivational-message">
              <span class="message-icon">⚡</span>
              <span class="message-text">BAWA SEMANGATMU, LUPAKAN PENATMU!</span>
            </div>
          </div>

          <!-- Right Column: QR Code -->
          <div class="ticket-column ticket-yellow">
            <div class="qr-container">
              <div class="qr-frame">
                <div class="qr-code">
                  <div class="qr-placeholder">
                    <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="3" y="3" width="7" height="7"></rect>
                      <rect x="14" y="3" width="7" height="7"></rect>
                      <rect x="3" y="14" width="7" height="7"></rect>
                      <rect x="14" y="14" width="7" height="7"></rect>
                      <path d="M8 12h8"></path>
                      <path d="M12 8v8"></path>
                    </svg>
                  </div>
                </div>
                <div class="qr-stripes">
                  <div class="stripe stripe-red"></div>
                  <div class="stripe stripe-orange"></div>
                  <div class="stripe stripe-yellow"></div>
                  <div class="stripe stripe-green"></div>
                  <div class="stripe stripe-blue"></div>
                  <div class="stripe stripe-purple"></div>
                </div>
              </div>
              <div class="scan-text">SCAN DI SINI</div>
              <button class="btn-view-ticket">LIHAT TIKET</button>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="action-buttons">
          <button class="btn-download">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            DOWNLOAD PDF
          </button>
          <button class="btn-save">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            SAVE MOBILE
          </button>
        </div>

        <!-- Back to Home -->
        <div class="back-home">
          <router-link to="/" class="back-link">Balik ke beranda</router-link>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="success-footer">
      <div class="footer-content">
        <div class="footer-icon footer-share">↗</div>
        <div class="footer-text">NIKETS X KARCIS.ID</div>
        <div class="footer-icon footer-star">★</div>
      </div>
      <div class="footer-copyright">
        © 2024 • THE MOST ECLECTIC FESTIVAL EXPERIENCE
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useEventsStore } from '../stores/events'
import { useLoading } from '../composables/useLoading'
import { formatEventDate } from '../utils/formatters'

const route = useRoute()
const eventsStore = useEventsStore()
const { showLoading, hideLoading } = useLoading()

const orderId = computed(() => route.query.orderId || `NK-${Date.now()}`)
const orderEmail = computed(() => route.query.email || 'alex.designer@example.com')

const event = computed(() => {
  const eventId = parseInt(route.params.id)
  return eventsStore.events.find(e => e.id === eventId)
})

onMounted(async () => {
  showLoading('Loading confirmation...')
  await new Promise(resolve => setTimeout(resolve, 800))
  hideLoading()
})

function getTicketClass() {
  // In a real app, this would come from the order data
  return 'FESTIVAL VIP'
}
</script>

<style scoped>
.success-page {
  min-height: 100vh;
  background-color: var(--pastel-yellow);
  background-image: 
    radial-gradient(circle at 2px 2px, rgba(0, 0, 0, 0.1) 1px, transparent 0),
    radial-gradient(circle at 8px 8px, rgba(59, 130, 246, 0.1) 1px, transparent 0);
  background-size: 30px 30px, 60px 60px;
}

/* Confirmation Banner */
.confirmation-banner {
  padding: 60px 20px 40px;
  text-align: center;
}

.banner-content {
  max-width: 800px;
  margin: 0 auto;
}

.banner-title {
  font-family: 'Kalam', cursive;
  font-size: 72px;
  font-weight: 700;
  color: var(--white);
  background-color: var(--pastel-blue);
  border: 4px solid var(--white);
  border-radius: 20px;
  padding: 30px 60px;
  display: inline-block;
  transform: rotate(-2deg);
  box-shadow: 8px 8px 0 var(--black);
  margin-bottom: 24px;
}

.email-confirmation {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  color: var(--black);
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 12px;
  padding: 16px 24px;
  display: inline-block;
  box-shadow: 4px 4px 0 var(--pastel-orange);
}

/* Ticket Section */
.ticket-section {
  padding: 40px 20px 80px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.ticket-grid {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 0;
  border: 4px solid var(--black);
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 40px;
  box-shadow: 8px 8px 0 var(--pastel-pink);
}

.ticket-column {
  padding: 32px;
  display: flex;
  flex-direction: column;
}

.ticket-pink {
  background-color: var(--pastel-pink);
}

.ticket-white {
  background-color: var(--white);
}

.ticket-yellow {
  background-color: var(--pastel-yellow);
}

.artist-frame {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.artist-image {
  width: 100%;
  max-width: 200px;
  aspect-ratio: 1;
  border: 4px solid var(--black);
  border-radius: 12px;
  overflow: hidden;
  background-color: var(--white);
}

.artist-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dark-gray);
}

.artist-label {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
  color: var(--black);
  text-align: center;
}

.exclusive-banner {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  color: var(--black);
  background-color: var(--pastel-yellow);
  border: 3px solid var(--black);
  border-radius: 8px;
  padding: 8px 16px;
  text-align: center;
  box-shadow: 3px 3px 0 var(--pastel-orange);
}

.ticket-id {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
  color: var(--black);
  text-align: center;
}

.event-label {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
  color: var(--dark-gray);
  margin-bottom: 8px;
  text-transform: uppercase;
}

.event-title {
  font-family: 'Kalam', cursive;
  font-size: 36px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 24px;
  line-height: 1.2;
}

.event-details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-label {
  font-family: 'Kalam', cursive;
  font-size: 12px;
  font-weight: 700;
  color: var(--dark-gray);
  text-transform: uppercase;
}

.detail-value {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 600;
  color: var(--black);
}

.ticket-class,
.ticket-access {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 2px dashed var(--black);
}

.ticket-access {
  border-bottom: none;
  margin-bottom: 20px;
}

.class-label,
.access-label {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  color: var(--black);
  text-transform: uppercase;
}

.class-value,
.access-value {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  color: var(--black);
}

.divider-line {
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

.motivational-message {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background-color: var(--pastel-cream);
  border-radius: 10px;
}

.message-icon {
  font-size: 24px;
  flex-shrink: 0;
}

.message-text {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  color: var(--black);
}

.qr-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.qr-frame {
  position: relative;
  width: 100%;
  max-width: 250px;
  aspect-ratio: 1;
  border: 4px solid var(--black);
  border-radius: 12px;
  overflow: hidden;
  background-color: var(--white);
}

.qr-code {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.qr-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--black);
}

.qr-stripes {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  pointer-events: none;
}

.stripe {
  flex: 1;
  height: 100%;
  border-right: 2px solid var(--black);
}

.stripe:last-child {
  border-right: none;
}

.stripe-red {
  background-color: #FF6B6B;
}

.stripe-orange {
  background-color: var(--pastel-orange);
}

.stripe-yellow {
  background-color: var(--pastel-yellow);
}

.stripe-green {
  background-color: var(--pastel-green);
}

.stripe-blue {
  background-color: var(--pastel-blue);
}

.stripe-purple {
  background-color: var(--pastel-purple);
}

.scan-text {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  color: var(--black);
  text-align: center;
}

.btn-view-ticket {
  padding: 12px 24px;
  background-color: var(--pastel-blue);
  color: var(--white);
  border: 3px solid var(--black);
  border-radius: 10px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 4px 4px 0 var(--pastel-orange);
  transition: all 0.3s ease;
}

.btn-view-ticket:hover {
  transform: translateY(-2px);
  box-shadow: 6px 6px 0 var(--pastel-orange);
}

/* Action Buttons */
.action-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.btn-download,
.btn-save {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 32px;
  border: 3px solid var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.btn-download {
  background-color: var(--pastel-pink);
  color: var(--white);
}

.btn-save {
  background-color: var(--white);
  color: var(--black);
}

.btn-download:hover,
.btn-save:hover {
  transform: translateY(-2px);
  box-shadow: 6px 6px 0 var(--pastel-orange);
}

.back-home {
  text-align: center;
  margin-bottom: 40px;
}

.back-link {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 600;
  color: var(--black);
  text-decoration: none;
  transition: color 0.3s ease;
}

.back-link:hover {
  color: var(--pastel-orange);
}

/* Footer */
.success-footer {
  background-color: #1a1a2e;
  border-top: 4px solid var(--black);
  padding: 40px 20px;
  text-align: center;
}

.footer-content {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  margin-bottom: 20px;
}

.footer-icon {
  width: 40px;
  height: 40px;
  border: 3px solid var(--white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: var(--white);
}

.footer-text {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--white);
}

.footer-copyright {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

@media (max-width: 1024px) {
  .ticket-grid {
    grid-template-columns: 1fr;
  }
  
  .banner-title {
    font-size: 48px;
    padding: 20px 40px;
  }
  
  .event-details-grid {
    grid-template-columns: 1fr;
  }
}
</style>
