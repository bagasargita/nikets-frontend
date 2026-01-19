<template>
  <aside class="sidebar">
    <div class="sidebar-content">
      <div class="filter-section">
        <h3 class="filter-title">Where?</h3>
        <div class="location-options">
          <button
            :class="['location-btn', { active: selectedLocation === 'Everywhere' }]"
            @click="setLocation('Everywhere')"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            Everywhere!
          </button>
          <button
            :class="['location-btn', { active: selectedLocation === 'Jakarta' }]"
            @click="setLocation('Jakarta')"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            Jakarta
          </button>
          <button
            :class="['location-btn', { active: selectedLocation === 'Bandung' }]"
            @click="setLocation('Bandung')"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            Bandung
          </button>
          <button
            :class="['location-btn', { active: selectedLocation === 'Bali' }]"
            @click="setLocation('Bali')"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            Bali
          </button>
        </div>
      </div>

      <div class="filter-section">
        <h3 class="filter-title">What Style?</h3>
        <div class="style-options">
          <label
            v-for="style in styles"
            :key="style"
            :class="['style-checkbox', { active: selectedStyles.includes(style) }]"
          >
            <input
              type="checkbox"
              :checked="selectedStyles.includes(style)"
              @change="toggleStyle(style)"
            />
            <span class="checkbox-custom"></span>
            <span class="checkbox-label">{{ style }}</span>
          </label>
        </div>
      </div>

      <div class="filter-section">
        <h3 class="filter-title">Pricey?</h3>
        <div class="price-slider-container">
          <div class="price-labels">
            <span>{{ formatPrice(priceRange[0], { prefix: 'Rp ' }) }}</span>
            <span>{{ formatPrice(priceRange[1], { prefix: 'Rp ' }) }}+</span>
          </div>
          <input
            type="range"
            :min="0"
            :max="5000000"
            :value="priceRange[1]"
            @input="handlePriceChange"
            class="price-slider"
          />
        </div>
      </div>
    </div>

    <div class="join-club-section">
      <div class="join-club-content">
        <p class="join-club-text">Join the Club! Get first dibs on all the coolest tickets!</p>
        <button class="btn">Sign Me Up!</button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useEventsStore } from '../stores/events'
import { formatPrice } from '../utils/formatters'

const eventsStore = useEventsStore()

const selectedLocation = computed(() => eventsStore.selectedLocation)
const selectedStyles = computed(() => eventsStore.selectedStyles)
const priceRange = computed(() => eventsStore.priceRange)

const styles = ['Pop', 'Indie', 'Jazz']

function setLocation(location) {
  eventsStore.setSelectedLocation(location)
}

function toggleStyle(style) {
  eventsStore.toggleStyle(style)
}

function handlePriceChange(event) {
  eventsStore.setPriceRange([0, parseInt(event.target.value)])
}
</script>

<style scoped>
.sidebar {
  width: 280px;
  padding: 20px;
  background-color: var(--off-white);
}

.sidebar-content {
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.filter-section {
  margin-bottom: 32px;
}

.filter-section:last-of-type {
  margin-bottom: 0;
}

.filter-title {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 16px;
}

.location-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.location-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border: 2px solid var(--black);
  border-radius: 10px;
  background-color: var(--white);
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  color: var(--black);
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
}

.location-btn:hover {
  transform: translateX(4px);
  box-shadow: 2px 2px 0 var(--pastel-orange);
}

.location-btn.active {
  background-color: var(--pastel-orange);
  box-shadow: 3px 3px 0 var(--accent-orange);
}

.style-options {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.style-checkbox {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.style-checkbox:hover {
  background-color: var(--pastel-cream);
}

.style-checkbox input {
  display: none;
}

.checkbox-custom {
  width: 24px;
  height: 24px;
  border: 2px solid var(--black);
  border-radius: 6px;
  position: relative;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.style-checkbox.active .checkbox-custom {
  background-color: var(--pastel-orange);
  border-color: var(--accent-orange);
}

.style-checkbox.active .checkbox-custom::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: var(--black);
  font-weight: bold;
  font-size: 16px;
}

.checkbox-label {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 600;
  color: var(--black);
}

.price-slider-container {
  padding: 8px 0;
}

.price-labels {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 600;
  color: var(--dark-gray);
}

.price-slider {
  width: 100%;
  height: 8px;
  border-radius: 4px;
  background: linear-gradient(to right, var(--pastel-orange) 0%, var(--pastel-blue) 100%);
  outline: none;
  -webkit-appearance: none;
}

.price-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--pastel-orange);
  border: 3px solid var(--black);
  cursor: pointer;
  box-shadow: 2px 2px 0 var(--accent-orange);
}

.price-slider::-moz-range-thumb {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--pastel-orange);
  border: 3px solid var(--black);
  cursor: pointer;
  box-shadow: 2px 2px 0 var(--accent-orange);
}

.join-club-section {
  margin-top: 24px;
  background-color: var(--pastel-yellow);
  border: 3px solid var(--black);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 4px 4px 0 var(--pastel-orange);
}

.join-club-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.join-club-text {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  color: var(--black);
  line-height: 1.5;
}

@media (max-width: 1024px) {
  .sidebar {
    width: 100%;
    padding: 16px;
  }
}
</style>
