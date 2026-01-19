<template>
  <div class="event-detail-page" v-if="event">
    <!-- Hero Section -->
    <div class="hero-section">
      <div class="hero-image-container">
        <img :src="event.image" :alt="event.title" class="hero-image" />
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="hero-badges">
            <span class="badge badge-green">SOLD OUT SOON</span>
            <span class="badge badge-white">{{ event.city }} PRESENTS</span>
          </div>
          <h1 class="hero-title">
            {{ event.title }}
            <span class="highlight">{{ getEventYear(event.date) }}</span>
          </h1>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
      <div class="container">
        <div class="content-grid">
          <!-- Left Column -->
          <div class="left-column">
            <!-- Date & Time Card -->
            <div class="info-card card-yellow">
              <div class="card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div class="card-content">
                <div class="card-label">DATE & TIME</div>
                <div class="card-value">{{ formatFullDate(event.date, { includeTime: true }) }} WIB</div>
              </div>
            </div>

            <!-- Location Card -->
            <div class="info-card card-white">
              <div class="card-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div class="card-content">
                <div class="card-label">LOCATION</div>
                <div class="card-value">{{ event.location }}</div>
              </div>
            </div>

            <!-- Navigation Tabs -->
            <div class="nav-tabs">
              <button
                v-for="tab in tabs"
                :key="tab"
                :class="['tab-btn', { active: activeTab === tab }]"
                @click="activeTab = tab"
              >
                {{ tab }}
              </button>
            </div>

            <!-- Tab Content -->
            <div class="tab-content">
              <!-- Overview Tab -->
              <div v-if="activeTab === 'OVERVIEW'" class="tab-panel">
                <div class="section">
                  <h2 class="section-title">
                    <span class="icon-square icon-orange"></span>
                    ABOUT THE SHOW
                  </h2>
                  <div class="section-content">
                    <p>{{ event.description }}</p>
                    <p>
                      Experience an unforgettable night of music at {{ event.location }}. 
                      This spectacular event brings together the best in {{ event.style.toLowerCase() }} music, 
                      featuring incredible performances that will leave you wanting more.
                    </p>
                    <p>
                      Join thousands of music lovers for an evening filled with energy, passion, and 
                      unforgettable moments. This is more than just a concert—it's a celebration of music 
                      and community.
                    </p>
                  </div>
                </div>

                <div class="section">
                  <h2 class="section-title">ARTIST PROFILE</h2>
                  <div class="artist-card">
                    <div class="artist-image">
                      <div class="artist-placeholder">
                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                      </div>
                    </div>
                    <div class="artist-info">
                      <h3 class="artist-name">{{ getArtistName(event.style) }}</h3>
                      <div class="artist-tags">
                        <span class="tag tag-pink">{{ getArtistTag1(event.style) }}</span>
                        <span class="tag tag-blue">{{ event.style.toUpperCase() }}</span>
                      </div>
                      <p class="artist-description">
                        {{ getArtistDescription(event.style) }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Artist Bio Tab -->
              <div v-if="activeTab === 'ARTIST BIO'" class="tab-panel">
                <div class="section">
                  <h2 class="section-title">ARTIST BIOGRAPHY</h2>
                  <div class="section-content">
                    <p>{{ getArtistDescription(event.style) }}</p>
                    <p>
                      With years of experience and a passion for creating memorable performances, 
                      this artist has become a household name in the {{ event.style.toLowerCase() }} music scene.
                    </p>
                  </div>
                </div>
              </div>

              <!-- Venue Tab -->
              <div v-if="activeTab === 'VENUE'" class="tab-panel">
                <div class="section">
                  <h2 class="section-title">
                    <span class="icon-square icon-blue"></span>
                    WHERE TO GO
                  </h2>
                  <div class="venue-card card-orange">
                    <h3 class="venue-name">{{ event.location }}</h3>
                    <p class="venue-address">{{ getVenueAddress(event.location) }}</p>
                    <button class="btn btn-white">GET DIRECTIONS →</button>
                  </div>
                  <div class="map-card">
                    <div class="map-placeholder">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      <p>Map View</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Terms Tab -->
              <div v-if="activeTab === 'TERMS'" class="tab-panel">
                <div class="section">
                  <h2 class="section-title">TERMS & CONDITIONS</h2>
                  <div class="section-content">
                    <ul class="terms-list">
                      <li>All tickets are non-refundable and non-transferable</li>
                      <li>Gates open at 16:00. Please arrive early to avoid queues</li>
                      <li>Valid ID required for entry</li>
                      <li>No outside food or beverages allowed</li>
                      <li>Professional cameras and recording devices are prohibited</li>
                      <li>Event is subject to weather conditions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column -->
          <div class="right-column">
            <!-- Ticket Price Section -->
            <div class="ticket-price-section">
              <div class="price-label">TICKET PRICE FROM</div>
              <div class="price-display">
                <span class="price-icon">⭐</span>
                <span class="price-amount">{{ formatPrice(event.price, { prefix: 'IDR ' }) }}</span>
              </div>
            </div>

            <!-- Ticket Categories -->
            <div class="ticket-categories">
              <div class="category-item" v-for="(category, index) in ticketCategories" :key="index">
                <span class="category-name">{{ category.name }}</span>
                <span class="category-price">{{ formatPrice(category.price, { prefix: 'IDR ' }) }}</span>
              </div>
            </div>

            <!-- Limited Offer -->
            <div class="limited-offer-card">
              <div class="offer-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </div>
              <div class="offer-content">
                <div class="offer-label">LIMITED OFFER</div>
                <div class="offer-text">Use Code: FESTA24 for 10% Off!</div>
              </div>
            </div>

            <!-- Get Tickets Button -->
            <router-link :to="`/event/${event.id}/tickets`" class="btn btn-green btn-large">GET TICKETS →</router-link>

            <!-- Ticket Features -->
            <div class="ticket-features">
              <div class="feature-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <span>E-TICKET</span>
              </div>
              <div class="feature-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>VERIFIED</span>
              </div>
            </div>

            <!-- Important Notice -->
            <div class="notice-card">
              <div class="notice-icon">⭐</div>
              <div class="notice-content">
                <div class="notice-label">IMPORTANT NOTICE</div>
                <div class="notice-text">
                  Gates open at 16:00. Please bring your original ID for validation. Let's party safely!
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="not-found">
    <h2>Event not found</h2>
    <router-link to="/explore" class="btn">Back to Explore</router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useEventsStore } from '../stores/events'
import { useLoading } from '../composables/useLoading'
import { formatFullDate, getEventYear, formatPrice } from '../utils/formatters'

const route = useRoute()
const eventsStore = useEventsStore()
const { showLoading, hideLoading } = useLoading()

const activeTab = ref('OVERVIEW')
const tabs = ['OVERVIEW', 'ARTIST BIO', 'VENUE', 'TERMS']

const event = computed(() => {
  const eventId = parseInt(route.params.id)
  return eventsStore.events.find(e => e.id === eventId)
})

const ticketCategories = computed(() => {
  if (!event.value) return []
  return [
    { name: 'FESTIVAL (STANDING)', price: event.value.price * 2.8 },
    { name: 'CATEGORY 1', price: event.value.price * 2.1 },
    { name: 'CATEGORY 2', price: event.value.price }
  ]
})

onMounted(async () => {
  showLoading('Loading event details...')
  await new Promise(resolve => setTimeout(resolve, 800))
  hideLoading()
})

function getArtistName(style) {
  const names = {
    'Rock': 'ROCK BAND COLLECTIVE',
    'Jazz': 'JAZZ ENSEMBLE',
    'Pop': 'POP ARTIST COLLECTIVE',
    'Indie': 'INDIE ARTIST COLLECTIVE'
  }
  return names[style] || 'ARTIST NAME'
}

function getArtistTag1(style) {
  const tags = {
    'Rock': 'SINGER-SONGWRITER',
    'Jazz': 'MUSICIAN',
    'Pop': 'SINGER-SONGWRITER',
    'Indie': 'INDIE ARTIST'
  }
  return tags[style] || 'ARTIST'
}

function getArtistDescription(style) {
  const descriptions = {
    'Rock': 'A dynamic rock band known for electrifying performances and powerful stage presence. With years of experience in the music industry, they bring energy and passion to every show.',
    'Jazz': 'An acclaimed jazz ensemble that blends traditional jazz with modern influences. Their smooth, soulful performances create an intimate and memorable musical experience.',
    'Pop': 'A talented pop artist collective that delivers catchy melodies and high-energy performances. Known for their chart-topping hits and engaging stage shows.',
    'Indie': 'An innovative indie artist collective pushing the boundaries of music. Their unique sound and authentic performances resonate with music lovers everywhere.'
  }
  return descriptions[style] || 'An amazing artist bringing incredible music to the stage.'
}

function getVenueAddress(location) {
  const addresses = {
    'Istora Senayan': 'Jl. Pintu Satu Senayan, Gelora, Tanah Abang, Central Jakarta',
    'Motion Blue': 'Jl. Jend. Sudirman No.52-53, RT.5/RW.3, Senayan, Central Jakarta',
    'GWK Park, Bali': 'Jl. Raya Uluwatu, Ungasan, Kuta Selatan, Badung, Bali',
    'Gedung Kesenian Jakarta': 'Jl. Gedung Kesenian No.1, Pinangsia, Taman Sari, West Jakarta',
    'Gedung Sate': 'Jl. Diponegoro No.22, Citarum, Bandung Wetan, Bandung',
    'Bali Beach Club': 'Jl. Pantai Kuta, Kuta, Badung, Bali',
    'Ancol Beach': 'Jl. Lodan Timur No.7, Ancol, Pademangan, North Jakarta',
    'Dago Tea House': 'Jl. Dago Giri No.99, Mekarwangi, Lembang, West Bandung'
  }
  return addresses[location] || `${location}, Indonesia`
}
</script>

<style scoped>
.event-detail-page {
  min-height: 100vh;
  background-color: var(--off-white);
}

/* Hero Section */
.hero-section {
  position: relative;
  width: 100%;
  margin-bottom: 40px;
}

.hero-image-container {
  position: relative;
  width: 100%;
  height: 500px;
  overflow: hidden;
  border-bottom: 4px solid var(--black);
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.7);
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.6));
}

.hero-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 40px;
  z-index: 2;
}

.hero-badges {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.badge {
  padding: 8px 16px;
  border: 3px solid var(--black);
  border-radius: 8px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  box-shadow: 3px 3px 0 var(--pastel-orange);
}

.badge-green {
  background-color: var(--pastel-green);
  color: var(--black);
}

.badge-white {
  background-color: var(--white);
  color: var(--black);
}

.hero-title {
  font-family: 'Kalam', cursive;
  font-size: 64px;
  font-weight: 700;
  color: var(--white);
  line-height: 1.2;
  text-shadow: 3px 3px 0 var(--black);
}

.hero-title .highlight {
  color: var(--pastel-yellow);
}

/* Main Content */
.main-content {
  padding: 40px 20px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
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
  gap: 24px;
}

.info-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border: 3px solid var(--black);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.card-yellow {
  background-color: var(--pastel-yellow);
}

.card-white {
  background-color: var(--white);
}

.card-icon {
  flex-shrink: 0;
  color: var(--black);
}

.card-content {
  flex: 1;
}

.card-label {
  font-family: 'Kalam', cursive;
  font-size: 12px;
  font-weight: 600;
  color: var(--dark-gray);
  margin-bottom: 4px;
  text-transform: uppercase;
}

.card-value {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--black);
}

/* Navigation Tabs */
.nav-tabs {
  display: flex;
  gap: 8px;
  border-bottom: 3px solid var(--black);
  padding-bottom: 0;
}

.tab-btn {
  padding: 12px 24px;
  border: 3px solid var(--black);
  border-bottom: none;
  border-radius: 12px 12px 0 0;
  background-color: var(--white);
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  color: var(--black);
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  top: 3px;
}

.tab-btn:hover {
  background-color: var(--pastel-cream);
}

.tab-btn.active {
  background-color: var(--dark-gray);
  color: var(--white);
  box-shadow: 0 -3px 0 var(--pastel-orange);
}

.tab-content {
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 12px;
  padding: 32px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.tab-panel {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.section {
  margin-bottom: 32px;
}

.section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-family: 'Kalam', cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.icon-square {
  width: 20px;
  height: 20px;
  border: 3px solid var(--black);
  border-radius: 4px;
  flex-shrink: 0;
}

.icon-orange {
  background-color: var(--pastel-orange);
}

.icon-blue {
  background-color: var(--pastel-blue);
}

.section-content {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  line-height: 1.8;
  color: var(--black);
}

.section-content p {
  margin-bottom: 16px;
}

.section-content p:last-child {
  margin-bottom: 0;
}

/* Artist Card */
.artist-card {
  display: flex;
  gap: 20px;
  padding: 20px;
  background-color: var(--pastel-pink);
  border: 3px solid var(--black);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--pastel-purple);
}

.artist-image {
  flex-shrink: 0;
}

.artist-placeholder {
  width: 120px;
  height: 120px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dark-gray);
}

.artist-info {
  flex: 1;
}

.artist-name {
  font-family: 'Kalam', cursive;
  font-size: 28px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 12px;
}

.artist-tags {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.tag {
  padding: 6px 12px;
  border: 2px solid var(--black);
  border-radius: 6px;
  font-family: 'Kalam', cursive;
  font-size: 12px;
  font-weight: 700;
  color: var(--white);
}

.tag-pink {
  background-color: var(--pastel-pink);
  color: var(--black);
}

.tag-blue {
  background-color: var(--pastel-blue);
  color: var(--black);
}

.artist-description {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  line-height: 1.6;
  color: var(--black);
}

/* Venue Card */
.venue-card {
  padding: 24px;
  margin-bottom: 20px;
  border: 3px solid var(--black);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--pastel-coral);
}

.card-orange {
  background-color: var(--pastel-orange);
}

.venue-name {
  font-family: 'Kalam', cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 8px;
}

.venue-address {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: var(--black);
  margin-bottom: 16px;
}

.btn-white {
  background-color: var(--white);
  color: var(--black);
  border-color: var(--black);
}

.map-card {
  padding: 40px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.map-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: var(--dark-gray);
  font-family: 'Kalam', cursive;
}

.terms-list {
  list-style: none;
  padding: 0;
}

.terms-list li {
  padding: 12px 0;
  padding-left: 24px;
  position: relative;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  line-height: 1.6;
}

.terms-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--pastel-orange);
  font-size: 24px;
}

/* Right Column */
.right-column {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.ticket-price-section {
  background-color: var(--dark-gray);
  padding: 24px;
  border: 3px solid var(--black);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--pastel-green);
}

.price-label {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
  color: var(--pastel-green);
  margin-bottom: 12px;
  text-transform: uppercase;
}

.price-display {
  display: flex;
  align-items: center;
  gap: 12px;
}

.price-icon {
  font-size: 24px;
}

.price-amount {
  font-family: 'Kalam', cursive;
  font-size: 36px;
  font-weight: 700;
  color: var(--white);
}

.ticket-categories {
  background-color: var(--dark-gray);
  padding: 20px;
  border: 3px solid var(--black);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.category-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 2px solid rgba(255, 255, 255, 0.2);
  font-family: 'Kalam', cursive;
}

.category-item:last-child {
  border-bottom: none;
}

.category-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--white);
}

.category-price {
  font-size: 18px;
  font-weight: 700;
  color: var(--pastel-yellow);
}

.limited-offer-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--pastel-pink);
}

.offer-icon {
  flex-shrink: 0;
  color: var(--pastel-pink);
}

.offer-content {
  flex: 1;
}

.offer-label {
  font-family: 'Kalam', cursive;
  font-size: 12px;
  font-weight: 600;
  color: var(--dark-gray);
  margin-bottom: 4px;
  text-transform: uppercase;
}

.offer-text {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  color: var(--black);
}

.btn-green {
  background-color: var(--pastel-green);
  color: var(--black);
  border-color: var(--black);
}

.btn-large {
  padding: 18px 32px;
  font-size: 20px;
  width: 100%;
  text-align: center;
}

.ticket-features {
  display: flex;
  gap: 16px;
  padding: 16px;
  background-color: var(--dark-gray);
  border: 3px solid var(--black);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
  color: var(--white);
}

.feature-item svg {
  color: var(--pastel-yellow);
}

.notice-card {
  display: flex;
  gap: 16px;
  padding: 20px;
  background-color: var(--pastel-pink);
  border: 3px solid var(--black);
  border-radius: 12px;
  box-shadow: 4px 4px 0 var(--pastel-purple);
}

.notice-icon {
  flex-shrink: 0;
  font-size: 24px;
}

.notice-content {
  flex: 1;
}

.notice-label {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 8px;
  text-transform: uppercase;
}

.notice-text {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  line-height: 1.6;
  color: var(--black);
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
  
  .hero-title {
    font-size: 48px;
  }
}

@media (max-width: 768px) {
  .hero-image-container {
    height: 400px;
  }
  
  .hero-title {
    font-size: 36px;
  }
  
  .nav-tabs {
    flex-wrap: wrap;
  }
  
  .tab-btn {
    font-size: 14px;
    padding: 10px 16px;
  }
  
  .artist-card {
    flex-direction: column;
  }
}
</style>
