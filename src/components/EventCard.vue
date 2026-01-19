<template>
  <div class="event-card">
    <div class="event-image-container">
      <img :src="event.image" :alt="event.title" class="event-image" />
      <div class="date-badge">
        {{ formatDate(event.date) }}
      </div>
      <div :class="['style-badge', getStyleClass(event.style)]">
        {{ getStyleTag(event.style) }}
      </div>
    </div>
    <div class="event-content">
      <h3 class="event-title">{{ event.title }}</h3>
      <div class="event-location">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        {{ event.location }}
      </div>
      <div class="event-price">Starting from {{ formatPrice(event.price, { prefix: 'IDR ' }) }}</div>
      <router-link :to="`/event/${event.id}`" class="btn event-btn">GO!</router-link>
    </div>
  </div>
</template>

<script setup>
import { formatDate, formatPrice } from '../utils/formatters'

const props = defineProps({
  event: {
    type: Object,
    required: true
  }
})

function getStyleClass(style) {
  const styleMap = {
    'Rock': 'style-rock',
    'Jazz': 'style-jazz',
    'Pop': 'style-pop',
    'Indie': 'style-indie'
  }
  return styleMap[style] || 'style-default'
}

function getStyleTag(style) {
  const tagMap = {
    'Rock': 'ROCK ON!',
    'Jazz': 'SMOOTH JAZZ',
    'Pop': 'ISLAND VIBES',
    'Indie': 'INDIE VIBES'
  }
  return tagMap[style] || style.toUpperCase()
}
</script>

<style scoped>
.event-card {
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 4px 4px 0 var(--pastel-blue);
}

.event-card:hover {
  transform: translateY(-4px);
  box-shadow: 6px 6px 0 var(--pastel-orange);
}

.event-image-container {
  position: relative;
  width: 100%;
  height: 240px;
  overflow: hidden;
  background: linear-gradient(135deg, var(--pastel-blue), var(--pastel-purple));
}

.event-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.date-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: var(--pastel-orange);
  color: var(--black);
  padding: 8px 12px;
  border-radius: 8px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  border: 2px solid var(--black);
  box-shadow: 2px 2px 0 var(--accent-orange);
  clip-path: polygon(10% 0%, 90% 0%, 100% 50%, 90% 100%, 10% 100%, 0% 50%);
}

.style-badge {
  position: absolute;
  bottom: 12px;
  left: 12px;
  padding: 6px 12px;
  border-radius: 6px;
  font-family: 'Kalam', cursive;
  font-size: 12px;
  font-weight: 700;
  border: 2px solid var(--black);
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.2);
}

.style-rock {
  background-color: var(--pastel-green);
  color: var(--black);
}

.style-jazz {
  background-color: var(--pastel-blue);
  color: var(--black);
}

.style-pop {
  background-color: var(--pastel-blue);
  color: var(--black);
}

.style-indie {
  background-color: var(--pastel-lavender);
  color: var(--black);
}

.style-default {
  background-color: var(--pastel-peach);
  color: var(--black);
}

.event-content {
  padding: 20px;
}

.event-title {
  font-family: 'Kalam', cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 12px;
}

.event-location {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: var(--dark-gray);
  margin-bottom: 8px;
}

.event-location svg {
  color: var(--pastel-orange);
  flex-shrink: 0;
}

.event-price {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 600;
  color: var(--black);
  margin-bottom: 16px;
}

.event-btn {
  width: 100%;
  text-align: center;
}
</style>
