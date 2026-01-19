<template>
  <footer class="bottom-footer">
    <div class="footer-container">
      <p class="copyright">© 2024 NIKETS. Dibuat dengan doodle & cinta.</p>
      <div class="footer-links">
        <a href="#" class="footer-link">Rules</a>
        <a href="#" class="footer-link">Privacy</a>
        <a href="#" class="footer-link">Help</a>
        <a href="#" class="footer-link">Friends</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.bottom-footer {
  background-color: var(--pastel-cream);
  border-top: 2px solid var(--black);
  padding: 24px 20px;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.copyright {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--dark-gray);
}

.footer-links {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.footer-link {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  color: var(--black);
  text-decoration: none;
  position: relative;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: var(--pastel-orange);
}

.footer-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: repeating-linear-gradient(
    90deg,
    var(--pastel-orange) 0px,
    var(--pastel-orange) 4px,
    transparent 4px,
    transparent 8px
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.footer-link:hover::after {
  opacity: 1;
}

@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    text-align: center;
  }
}
</style>
