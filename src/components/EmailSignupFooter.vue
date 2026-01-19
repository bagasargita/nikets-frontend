<template>
  <footer class="email-signup-footer">
    <div class="footer-container">
      <h2 class="footer-title">Jangan sampe ketinggalan konser!</h2>
      <p class="footer-text">Gabung sama 50,000+ temen. Dapet notif konser langsung ke inbox. Nggak ada spam, janji!</p>
      <div class="email-signup-form">
        <div class="heart-icon">❤️</div>
        <input
          type="email"
          class="email-input"
          placeholder="Email terbaik lu..."
          v-model="email"
        />
        <button class="btn btn-orange" @click="handleSignup">Gas Gabung!</button>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')

function handleSignup() {
  if (email.value) {
    alert(`Makasih udah gabung! Notif konser bakal dikirim ke ${email.value}`)
    email.value = ''
  }
}
</script>

<style scoped>
.email-signup-footer {
  background: linear-gradient(135deg, var(--pastel-cream), var(--pastel-yellow));
  padding: 60px 20px;
  margin-top: 80px;
  border-top: 4px solid var(--black);
}

.footer-container {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.footer-title {
  font-family: 'Kalam', cursive;
  font-size: 42px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 16px;
}

.footer-text {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  color: var(--dark-gray);
  margin-bottom: 32px;
  line-height: 1.6;
}

.email-signup-form {
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 600px;
  margin: 0 auto;
  position: relative;
}

.heart-icon {
  font-size: 24px;
  position: absolute;
  left: -40px;
  top: 50%;
  transform: translateY(-50%);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(-50%) scale(1); }
  50% { transform: translateY(-50%) scale(1.2); }
}

.email-input {
  flex: 1;
  padding: 16px 20px;
  border: 3px solid var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  background-color: var(--white);
  box-shadow: 3px 3px 0 var(--pastel-orange);
}

.email-input:focus {
  outline: none;
  box-shadow: 4px 4px 0 var(--accent-orange);
}

.btn-orange {
  padding: 16px 32px;
  font-size: 18px;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .email-signup-form {
    flex-direction: column;
  }
  
  .heart-icon {
    position: static;
    transform: none;
  }
  
  .email-input {
    width: 100%;
  }
}
</style>
