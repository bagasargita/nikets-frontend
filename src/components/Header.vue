<template>
  <header class="header">
    <div class="header-container">
      <div class="logo-section">
        <div class="logo-icon">
          <div class="hexagon"></div>
        </div>
        <h1 class="logo-text">NIKETS</h1>
      </div>
      
      <div class="search-section">
        <div class="search-bar">
          <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            class="search-input"
            placeholder="Cari konser favorit lu..."
            :value="searchQuery"
            @input="handleSearch"
          />
        </div>
      </div>
      
      <nav class="nav-section">
        <router-link to="/" class="nav-link" active-class="active">Home</router-link>
        <router-link to="/explore" class="nav-link" active-class="active">Explore</router-link>
        <router-link to="/concerts" class="nav-link" active-class="active">Concerts</router-link>
        <router-link to="/my-fun" class="nav-link" active-class="active">My Fun</router-link>
      </nav>
      
      <div class="icons-section">
        <div class="icon-button notification-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          <span class="notification-dot"></span>
        </div>
        <div class="icon-button profile-icon">
          <div class="hexagon-small"></div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useEventsStore } from '../stores/events'

const eventsStore = useEventsStore()

const searchQuery = computed(() => eventsStore.searchQuery)

function handleSearch(event) {
  eventsStore.setSearchQuery(event.target.value)
}
</script>

<style scoped>
.header {
  background-color: var(--off-white);
  border-bottom: 3px solid var(--black);
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  position: relative;
  width: 40px;
  height: 40px;
}

.hexagon {
  width: 40px;
  height: 40px;
  background-color: var(--pastel-orange);
  clip-path: polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%);
  border: 2px solid var(--white);
  position: relative;
}

.logo-text {
  font-family: 'Kalam', cursive;
  font-size: 28px;
  font-weight: 700;
  color: var(--black);
  letter-spacing: -0.5px;
}

.search-section {
  flex: 1;
  max-width: 500px;
}

.search-bar {
  position: relative;
  display: flex;
  align-items: center;
  background-color: var(--white);
  border: 2px solid var(--black);
  border-radius: 12px;
  padding: 10px 16px;
  box-shadow: 2px 2px 0 var(--pastel-orange);
}

.search-icon {
  color: var(--dark-gray);
  margin-right: 12px;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  background: transparent;
  color: var(--black);
}

.search-input::placeholder {
  color: var(--dark-gray);
  opacity: 0.6;
}

.nav-section {
  display: flex;
  gap: 24px;
  align-items: center;
}

.nav-link {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 600;
  color: var(--black);
  text-decoration: none;
  position: relative;
  padding: 8px 0;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: var(--pastel-orange);
}

.nav-link.active {
  color: var(--pastel-orange);
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 0;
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

.icons-section {
  display: flex;
  gap: 16px;
  align-items: center;
}

.icon-button {
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.icon-button:hover {
  transform: scale(1.1);
}

.notification-icon {
  color: var(--black);
}

.notification-dot {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 10px;
  height: 10px;
  background-color: var(--pastel-orange);
  border-radius: 50%;
  border: 2px solid var(--off-white);
}

.profile-icon {
  width: 40px;
  height: 40px;
}

.hexagon-small {
  width: 40px;
  height: 40px;
  background-color: var(--pastel-orange);
  clip-path: polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%);
  border: 2px solid var(--black);
  position: relative;
}

.hexagon-small::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60%;
  height: 60%;
  background: repeating-linear-gradient(
    45deg,
    transparent,
    transparent 4px,
    var(--black) 4px,
    var(--black) 8px
  );
  opacity: 0.3;
}

@media (max-width: 1024px) {
  .header-container {
    flex-wrap: wrap;
  }
  
  .search-section {
    order: 3;
    width: 100%;
    max-width: 100%;
  }
}
</style>
