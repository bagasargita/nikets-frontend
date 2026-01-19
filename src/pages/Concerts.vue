<template>
  <div class="concerts-page">
    <div class="page-container">
      <Sidebar />
      
      <main class="main-content">
        <div class="breadcrumbs">
          <span>CONCERTS</span>
        </div>
        
        <div class="page-header">
          <h1 class="page-title">Live Concerts</h1>
          <p class="page-subtitle">~ {{ concertEvents.length }} konser nungguin lu ~</p>
        </div>
        
        <div class="events-grid">
          <EventCard
            v-for="event in concertEvents"
            :key="event.id"
            :event="event"
          />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useEventsStore } from '../stores/events'
import Sidebar from '../components/Sidebar.vue'
import EventCard from '../components/EventCard.vue'

const eventsStore = useEventsStore()

const concertEvents = computed(() => {
  return eventsStore.events.filter(event => 
    ['Rock', 'Pop', 'Jazz'].includes(event.style)
  )
})
</script>

<style scoped>
.concerts-page {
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
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
  color: var(--dark-gray);
  margin-bottom: 24px;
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

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 32px;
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
}
</style>
