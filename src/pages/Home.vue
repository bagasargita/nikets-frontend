<template>
  <div class="home-page">
    <!-- Featured Hero Event -->
    <div class="hero-event-section" v-if="featuredEvent">
      <div class="hero-image-container">
        <img :src="featuredEvent.image" :alt="featuredEvent.title" class="hero-image" />
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="hero-badges">
            <span class="badge badge-green">WOI, TIKETNYA MAU HABIS</span>
            <span class="badge badge-white">{{ featuredEvent.city }} PRESENTS</span>
          </div>
          <h1 class="hero-title">
            {{ featuredEvent.title }}
            <span class="highlight">{{ getEventYear(featuredEvent.date) }}</span>
          </h1>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
      <div class="container">
        <!-- Quick Info Cards -->
        <div class="quick-info-grid">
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
              <div class="card-label">UPCOMING EVENTS</div>
              <div class="card-value">{{ upcomingCount }} Events</div>
            </div>
          </div>

          <div class="info-card card-blue">
            <div class="card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div class="card-content">
              <div class="card-label">LOCATIONS</div>
              <div class="card-value">{{ locationCount }} Cities</div>
            </div>
          </div>

          <div class="info-card card-pink">
            <div class="card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
              </svg>
            </div>
            <div class="card-content">
              <div class="card-label">STYLES</div>
              <div class="card-value">{{ styleCount }} Genres</div>
            </div>
          </div>
        </div>

        <!-- Featured Events Section -->
        <div class="featured-section">
          <div class="section-header">
            <h2 class="section-title">
              <span class="icon-square icon-orange"></span>
              FEATURED EVENTS
            </h2>
            <router-link to="/explore" class="view-all-link">View All →</router-link>
          </div>
          
          <div class="events-grid">
            <EventCard
              v-for="event in featuredEvents"
              :key="event.id"
              :event="event"
            />
          </div>
        </div>

        <!-- Event Creator CTA Section -->
        <div class="creator-cta-section">
          <div class="cta-card">
            <div class="cta-content">
              <div class="cta-icon">🎪</div>
              <h2 class="cta-title">Jadi Event Creator?</h2>
              <p class="cta-description">
                Bikin konser lu sendiri, jual tiket, dan kelola semuanya dengan mudah. 
                Platform paling gampang buat event organizer!
              </p>
              <div class="cta-buttons">
                <router-link to="/event-creator/register" class="btn btn-cta-primary">
                  Daftar Jadi Creator
                </router-link>
                <router-link to="/event-creator/login" class="btn btn-cta-secondary">
                  Login Creator
                </router-link>
              </div>
            </div>
            <div class="cta-features">
              <div class="cta-feature">
                <span class="feature-check">✓</span>
                <span>Dashboard simpel</span>
              </div>
              <div class="cta-feature">
                <span class="feature-check">✓</span>
                <span>Pembayaran cepat</span>
              </div>
              <div class="cta-feature">
                <span class="feature-check">✓</span>
                <span>Laporan real-time</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Categories Section -->
        <div class="categories-section">
          <h2 class="section-title">
            <span class="icon-square icon-green"></span>
            BROWSE BY CATEGORY
          </h2>
          <div class="categories-grid">
            <router-link
              to="/concerts"
              class="category-card"
            >
              <div class="category-icon" style="background-color: var(--pastel-orange)">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M9 18V5l12-2v13"></path>
                  <circle cx="6" cy="18" r="3"></circle>
                  <circle cx="18" cy="16" r="3"></circle>
                </svg>
              </div>
              <h3 class="category-name">CONCERTS</h3>
              <p class="category-count">{{ concertsCount }} Events</p>
            </router-link>
            
            <router-link
              to="/explore"
              class="category-card"
            >
              <div class="category-icon" style="background-color: var(--pastel-blue)">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <h3 class="category-name">FESTIVALS</h3>
              <p class="category-count">{{ festivalsCount }} Events</p>
            </router-link>
            
            <router-link
              to="/explore"
              class="category-card"
            >
              <div class="category-icon" style="background-color: var(--pastel-green)">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                </svg>
              </div>
              <h3 class="category-name">SPORTS</h3>
              <p class="category-count">Coming Soon</p>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useEventsStore } from '../stores/events'
import { getEventYear } from '../utils/formatters'
import EventCard from '../components/EventCard.vue'

const eventsStore = useEventsStore()

const featuredEvent = computed(() => {
  return eventsStore.events[0] // First event as hero
})

const featuredEvents = computed(() => {
  return eventsStore.events.slice(1, 4) // Next 3 events
})

const upcomingCount = computed(() => {
  return eventsStore.events.length
})

const locationCount = computed(() => {
  const locations = new Set(eventsStore.events.map(e => e.city))
  return locations.size
})

const styleCount = computed(() => {
  const styles = new Set(eventsStore.events.map(e => e.style))
  return styles.size
})

const concertsCount = computed(() => {
  return eventsStore.events.filter(e => ['Rock', 'Pop', 'Jazz'].includes(e.style)).length
})

const festivalsCount = computed(() => {
  return eventsStore.events.filter(e => e.style === 'Pop').length
})
</script>

<style scoped>
.home-page {
  flex: 1;
  background-color: var(--off-white);
  background-image: 
    radial-gradient(circle at 2px 2px, rgba(0, 0, 0, 0.05) 1px, transparent 0);
  background-size: 40px 40px;
}

/* Hero Event Section */
.hero-event-section {
  position: relative;
  width: 100%;
  margin-bottom: 0;
  border-bottom: 4px solid var(--black);
}

.hero-image-container {
  position: relative;
  width: 100%;
  height: 600px;
  overflow: hidden;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.75);
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6));
}

.hero-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 60px 40px;
  z-index: 2;
}

.hero-badges {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.badge {
  padding: 10px 20px;
  border: 3px solid var(--black);
  border-radius: 10px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  box-shadow: 4px 4px 0 var(--pastel-orange);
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
  font-size: 72px;
  font-weight: 700;
  color: var(--white);
  line-height: 1.2;
  text-shadow: 4px 4px 0 var(--black), 6px 6px 0 var(--pastel-orange);
}

.hero-title .highlight {
  color: var(--pastel-yellow);
  display: block;
  margin-top: 8px;
}

/* Main Content */
.main-content {
  padding: 60px 20px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

/* Quick Info Grid */
.quick-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 60px;
}

.info-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  border: 3px solid var(--black);
  border-radius: 16px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
  transition: all 0.3s ease;
}

.info-card:hover {
  transform: translateY(-4px);
  box-shadow: 6px 6px 0 var(--pastel-orange);
}

.card-yellow {
  background-color: var(--pastel-yellow);
}

.card-blue {
  background-color: var(--pastel-blue);
}

.card-pink {
  background-color: var(--pastel-pink);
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
  font-size: 14px;
  font-weight: 600;
  color: var(--dark-gray);
  margin-bottom: 6px;
  text-transform: uppercase;
}

.card-value {
  font-family: 'Kalam', cursive;
  font-size: 32px;
  font-weight: 700;
  color: var(--black);
}

/* Featured Section */
.featured-section {
  margin-bottom: 80px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 20px;
}

.section-title {
  font-family: 'Kalam', cursive;
  font-size: 42px;
  font-weight: 700;
  color: var(--black);
  display: flex;
  align-items: center;
  gap: 16px;
}

.icon-square {
  width: 24px;
  height: 24px;
  border: 3px solid var(--black);
  border-radius: 6px;
  flex-shrink: 0;
}

.icon-orange {
  background-color: var(--pastel-orange);
}

.icon-green {
  background-color: var(--pastel-green);
}

.view-all-link {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  color: var(--black);
  text-decoration: none;
  padding: 12px 24px;
  border: 3px solid var(--black);
  border-radius: 10px;
  background-color: var(--pastel-cream);
  transition: all 0.3s ease;
  box-shadow: 3px 3px 0 var(--pastel-orange);
}

.view-all-link:hover {
  transform: translateY(-2px);
  box-shadow: 4px 4px 0 var(--pastel-orange);
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 32px;
}

/* Event Creator CTA Section */
.creator-cta-section {
  margin: 80px 0;
}

.cta-card {
  background: linear-gradient(135deg, var(--pastel-yellow), var(--pastel-orange));
  border: 4px solid var(--black);
  border-radius: 20px;
  padding: 48px;
  box-shadow: 8px 8px 0 var(--pastel-pink);
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
  align-items: center;
}

.cta-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cta-icon {
  font-size: 64px;
  margin-bottom: 8px;
}

.cta-title {
  font-family: 'Kalam', cursive;
  font-size: 42px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 8px;
}

.cta-description {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  color: var(--black);
  line-height: 1.6;
  margin-bottom: 8px;
}

.cta-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.btn-cta-primary {
  background-color: var(--black);
  color: var(--white);
  border-color: var(--black);
  padding: 16px 32px;
  font-size: 18px;
}

.btn-cta-primary:hover {
  background-color: var(--pastel-green);
  color: var(--black);
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.btn-cta-secondary {
  background-color: var(--white);
  color: var(--black);
  border-color: var(--black);
  padding: 16px 32px;
  font-size: 18px;
}

.btn-cta-secondary:hover {
  background-color: var(--pastel-cream);
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.cta-features {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 16px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.cta-feature {
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  color: var(--black);
}

.feature-check {
  width: 32px;
  height: 32px;
  background-color: var(--pastel-green);
  border: 3px solid var(--black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: var(--black);
  flex-shrink: 0;
}

/* Categories Section */
.categories-section {
  margin-bottom: 40px;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 24px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 16px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 6px 6px 0 var(--pastel-orange);
}

.category-icon {
  width: 80px;
  height: 80px;
  border: 3px solid var(--black);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  color: var(--black);
}

.category-name {
  font-family: 'Kalam', cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 8px;
  text-align: center;
}

.category-count {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: var(--dark-gray);
  text-align: center;
}

@media (max-width: 1024px) {
  .hero-title {
    font-size: 56px;
  }
  
  .section-title {
    font-size: 36px;
  }
  
  .cta-card {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  
  .cta-buttons {
    flex-direction: column;
  }
  
  .btn-cta-primary,
  .btn-cta-secondary {
    width: 100%;
    text-align: center;
  }
}

@media (max-width: 768px) {
  .hero-image-container {
    height: 450px;
  }
  
  .hero-content {
    padding: 40px 20px;
  }
  
  .hero-title {
    font-size: 42px;
  }
  
  .hero-title .highlight {
    font-size: 36px;
  }
  
  .section-title {
    font-size: 28px;
  }
  
  .quick-info-grid {
    grid-template-columns: 1fr;
  }
  
  .events-grid {
    grid-template-columns: 1fr;
  }
  
  .categories-grid {
    grid-template-columns: 1fr;
  }
}
</style>
