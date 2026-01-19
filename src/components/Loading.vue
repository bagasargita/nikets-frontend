<template>
  <Transition name="fade">
    <div v-if="isLoading" class="loading-overlay">
      <div class="loading-container">
        <div class="doodle-loader">
          <!-- Doodle circles -->
          <div class="doodle-circle circle-1"></div>
          <div class="doodle-circle circle-2"></div>
          <div class="doodle-circle circle-3"></div>
          <div class="doodle-circle circle-4"></div>
          <div class="doodle-circle circle-5"></div>
          
          <!-- Doodle lines connecting circles -->
          <svg class="doodle-lines" viewBox="0 0 120 120">
            <path
              d="M 30 60 Q 60 30, 90 60"
              fill="none"
              stroke="var(--black)"
              stroke-width="2"
              stroke-linecap="round"
              class="line-1"
            />
            <path
              d="M 60 30 Q 90 60, 60 90"
              fill="none"
              stroke="var(--black)"
              stroke-width="2"
              stroke-linecap="round"
              class="line-2"
            />
            <path
              d="M 90 60 Q 60 90, 30 60"
              fill="none"
              stroke="var(--black)"
              stroke-width="2"
              stroke-linecap="round"
              class="line-3"
            />
          </svg>
        </div>
        
        <div class="loading-text">
          <p class="loading-message">{{ loadingMessage }}</p>
          <div class="loading-dots">
            <span class="dot dot-1">.</span>
            <span class="dot dot-2">.</span>
            <span class="dot dot-3">.</span>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue'
import { useLoadingStore } from '../stores/loading'

const loadingStore = useLoadingStore()

const isLoading = computed(() => loadingStore.isLoading)
const loadingMessage = computed(() => loadingStore.loadingMessage)
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.678);
  backdrop-filter: blur(1px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeIn 0.3s ease;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 24px 32px;
  background-color: var(--white);
  border: 3px solid var(--black);
  border-radius: 16px;
  box-shadow: 6px 6px 0 var(--pastel-orange), 12px 12px 0 var(--pastel-blue);
  position: relative;
}

.doodle-loader {
  position: relative;
  width: 120px;
  height: 120px;
}

.doodle-circle {
  position: absolute;
  border: 4px solid var(--black);
  border-radius: 50%;
  background-color: var(--white);
  animation: doodleBounce 1.5s ease-in-out infinite;
}

.circle-1 {
  width: 24px;
  height: 24px;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--pastel-orange);
  animation-delay: 0s;
  border-width: 3px;
}

.circle-2 {
  width: 20px;
  height: 20px;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  background-color: var(--pastel-blue);
  animation-delay: 0.3s;
  border-width: 3px;
}

.circle-3 {
  width: 26px;
  height: 26px;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--pastel-pink);
  animation-delay: 0.6s;
  border-width: 3px;
}

.circle-4 {
  width: 18px;
  height: 18px;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  background-color: var(--pastel-green);
  animation-delay: 0.9s;
  border-width: 3px;
}

.circle-5 {
  width: 16px;
  height: 16px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--pastel-yellow);
  animation-delay: 1.2s;
  border-width: 3px;
}

.doodle-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.6;
}

.line-1 {
  animation: drawLine 2s ease-in-out infinite;
  stroke-dasharray: 120;
  stroke-dashoffset: 120;
  stroke-width: 2;
}

.line-2 {
  animation: drawLine 2s ease-in-out infinite 0.5s;
  stroke-dasharray: 120;
  stroke-dashoffset: 120;
  stroke-width: 2;
}

.line-3 {
  animation: drawLine 2s ease-in-out infinite 1s;
  stroke-dasharray: 120;
  stroke-dashoffset: 120;
  stroke-width: 2;
}

@keyframes doodleBounce {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1) rotate(0deg);
    border-radius: 50%;
  }
  25% {
    transform: translate(-50%, -50%) scale(1.2) rotate(5deg);
    border-radius: 45% 55% 45% 55%;
  }
  50% {
    transform: translate(-50%, -50%) scale(0.9) rotate(-5deg);
    border-radius: 55% 45% 55% 45%;
  }
  75% {
    transform: translate(-50%, -50%) scale(1.1) rotate(3deg);
    border-radius: 50% 50% 45% 55%;
  }
}

@keyframes drawLine {
  0% {
    stroke-dashoffset: 120;
  }
  50% {
    stroke-dashoffset: 0;
  }
  100% {
    stroke-dashoffset: -120;
  }
}

.loading-text {
  text-align: center;
}

.loading-message {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 8px;
}

.loading-dots {
  display: flex;
  justify-content: center;
  gap: 6px;
}

.dot {
  font-family: 'Kalam', cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--pastel-orange);
  animation: dotBounce 1.4s ease-in-out infinite;
}

.dot-1 {
  animation-delay: 0s;
}

.dot-2 {
  animation-delay: 0.2s;
}

.dot-3 {
  animation-delay: 0.4s;
}

@keyframes dotBounce {
  0%, 80%, 100% {
    transform: translateY(0) scale(1);
    opacity: 0.5;
  }
  40% {
    transform: translateY(-10px) scale(1.2);
    opacity: 1;
  }
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .loading-container {
    padding: 20px 24px;
    margin: 20px;
  }

  .doodle-loader {
    width: 100px;
    height: 100px;
  }

  .circle-1 {
    width: 20px;
    height: 20px;
  }
  
  .circle-2 {
    width: 18px;
    height: 18px;
  }
  
  .circle-3 {
    width: 22px;
    height: 22px;
  }
  
  .circle-4 {
    width: 16px;
    height: 16px;
  }
  
  .circle-5 {
    width: 14px;
    height: 14px;
  }

  .loading-message {
    font-size: 16px;
  }
  
  .dot {
    font-size: 20px;
  }
}
</style>
