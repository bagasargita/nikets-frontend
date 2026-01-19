<template>
  <div class="my-fun-page">
    <div class="page-container">
      <main class="main-content">
        <div class="breadcrumbs">
          <span>MY FUN</span>
        </div>
        
        <div class="page-header">
          <h1 class="page-title">Konser Favorit Lu</h1>
          <p class="page-subtitle">~ Koleksi konser yang lu simpen ~</p>
        </div>
        
        <div v-if="savedEvents.length === 0" class="empty-state">
          <div class="empty-icon">🎉</div>
          <h2>Belum ada konser yang disimpen!</h2>
          <p>Jelajahin dulu, simpen konser favorit lu</p>
          <router-link to="/explore" class="btn btn-orange">
            Gas Jelajahin
          </router-link>
        </div>
        
        <div v-else class="events-grid">
          <EventCard
            v-for="event in savedEvents"
            :key="event.id"
            :event="event"
          />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import EventCard from '../components/EventCard.vue'

// In a real app, this would come from a store or API
const savedEvents = ref([])
</script>

<style scoped>
.my-fun-page {
  flex: 1;
  background-color: var(--off-white);
  padding: 40px 20px;
}

.page-container {
  max-width: 1400px;
  margin: 0 auto;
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

.empty-state {
  text-align: center;
  padding: 80px 20px;
  background-color: var(--white);
  border: 3px dashed var(--black);
  border-radius: 16px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 24px;
}

.empty-state h2 {
  font-family: 'Kalam', cursive;
  font-size: 32px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 12px;
}

.empty-state p {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  color: var(--dark-gray);
  margin-bottom: 32px;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 32px;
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
