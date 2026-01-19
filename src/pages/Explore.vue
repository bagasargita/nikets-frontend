<template>
  <div class="explore-page">
    <div class="page-container">
      <Sidebar />
      
      <main class="main-content">
        <div class="breadcrumbs">
          <span>EXPLORE</span>
          <span class="separator">→</span>
          <span class="active">PARTY DISCOVERY</span>
        </div>
        
        <div class="page-header">
          <h1 class="page-title">Find Your Vibe!</h1>
          <p class="page-subtitle">~ {{ filteredEvents.length }} konser siap lu datengin ~</p>
        </div>
        
        <div class="content-controls">
          <div class="category-tabs">
            <button
              v-for="category in categories"
              :key="category"
              :class="['tab-btn', { active: selectedCategory === category }]"
              @click="setCategory(category)"
            >
              {{ category }}
            </button>
          </div>
          
          <div class="sort-control">
            <span class="sort-label">Sorted by:</span>
            <select class="sort-select" :value="sortBy" @change="handleSortChange">
              <option value="Popular Stuff">Popular Stuff</option>
              <option value="Price: Low to High">Price: Low to High</option>
              <option value="Price: High to Low">Price: High to Low</option>
              <option value="Date: Soonest">Date: Soonest</option>
            </select>
          </div>
        </div>
        
        <div class="events-grid">
          <EventCard
            v-for="event in displayedEvents"
            :key="event.id"
            :event="event"
          />
        </div>
        
        <div class="show-more-section" v-if="hasMoreEvents">
          <button class="btn show-more-btn" @click="showMore">
            Gas Lihat Lagi!
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M6 9l6 6 6-6"></path>
            </svg>
          </button>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useEventsStore } from '../stores/events'
import { useLoading } from '../composables/useLoading'
import Sidebar from '../components/Sidebar.vue'
import EventCard from '../components/EventCard.vue'

const eventsStore = useEventsStore()
const { showLoading, hideLoading } = useLoading()

const filteredEvents = computed(() => eventsStore.filteredEvents)
const selectedCategory = computed(() => eventsStore.selectedCategory)
const sortBy = computed(() => eventsStore.sortBy)

const categories = ['Everything', 'Today', 'Weekend']
const eventsPerPage = 6
const displayedCount = ref(eventsPerPage)

const displayedEvents = computed(() => {
  return filteredEvents.value.slice(0, displayedCount.value)
})

const hasMoreEvents = computed(() => {
  return filteredEvents.value.length > displayedCount.value
})

// Simulate loading when page first loads
onMounted(async () => {
  showLoading('Finding your vibe...')
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500))
  hideLoading()
})

// Watch for filter changes and show loading
watch(
  [() => eventsStore.selectedLocation, () => eventsStore.selectedStyles, () => eventsStore.priceRange],
  async () => {
    showLoading('Filtering events...')
    await new Promise(resolve => setTimeout(resolve, 800))
    hideLoading()
  }
)

function setCategory(category) {
  showLoading('Loading ' + category.toLowerCase() + ' events...')
  eventsStore.setSelectedCategory(category)
  displayedCount.value = eventsPerPage
  // Simulate loading delay
  setTimeout(() => {
    hideLoading()
  }, 600)
}

function handleSortChange(event) {
  showLoading('Sorting events...')
  eventsStore.setSortBy(event.target.value)
  // Simulate loading delay
  setTimeout(() => {
    hideLoading()
  }, 500)
}

function showMore() {
  showLoading('Loading more fun...')
  displayedCount.value += eventsPerPage
  // Simulate loading delay
  setTimeout(() => {
    hideLoading()
  }, 700)
}
</script>

<style scoped>
.explore-page {
  flex: 1;
  background-color: var(--off-white);
  padding: 40px 20px;
}

.page-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  gap: 40px;
}

.main-content {
  flex: 1;
}

.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
  color: var(--dark-gray);
  margin-bottom: 24px;
}

.separator {
  color: var(--pastel-orange);
}

.breadcrumbs .active {
  color: var(--black);
  position: relative;
}

.breadcrumbs .active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  right: 0;
  height: 3px;
  background: repeating-linear-gradient(
    90deg,
    var(--pastel-orange) 0px,
    var(--pastel-orange) 8px,
    transparent 8px,
    transparent 16px
  );
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 16px;
}

.page-title {
  font-family: 'Kalam', cursive;
  font-size: 56px;
  font-weight: 700;
  color: var(--black);
  line-height: 1.2;
}

.page-subtitle {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-style: italic;
  color: var(--dark-gray);
}

.content-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 20px;
}

.category-tabs {
  display: flex;
  gap: 8px;
}

.tab-btn {
  padding: 12px 24px;
  border: 2px solid var(--black);
  border-radius: 10px;
  background-color: var(--white);
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  color: var(--black);
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.tab-btn:hover {
  background-color: var(--pastel-cream);
  transform: translateY(-2px);
}

.tab-btn.active {
  background-color: var(--pastel-orange);
  box-shadow: 3px 3px 0 var(--accent-orange);
}

.tab-btn.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  right: 0;
  height: 3px;
  background: repeating-linear-gradient(
    90deg,
    var(--pastel-orange) 0px,
    var(--pastel-orange) 8px,
    transparent 8px,
    transparent 16px
  );
}

.sort-control {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sort-label {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  color: var(--black);
}

.sort-select {
  padding: 10px 16px;
  border: 2px solid var(--black);
  border-radius: 8px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  background-color: var(--white);
  color: var(--black);
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%231A1A1A' stroke-width='2'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 40px;
}

.sort-select:focus {
  outline: none;
  border-color: var(--pastel-orange);
  box-shadow: 0 0 0 3px rgba(255, 184, 140, 0.3);
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 32px;
  margin-bottom: 40px;
}

.show-more-section {
  text-align: center;
  margin-top: 40px;
}

.show-more-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 32px;
  font-size: 18px;
}

@media (max-width: 1024px) {
  .page-container {
    flex-direction: column;
  }
  
  .page-title {
    font-size: 42px;
  }
  
  .events-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 32px;
  }
  
  .events-grid {
    grid-template-columns: 1fr;
  }
  
  .content-controls {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
