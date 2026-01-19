<template>
  <div class="register-page">
    <!-- Main Content -->
    <div class="register-content">
      <div class="container">
        <div class="register-wrapper">
          <!-- Left Side: Info -->
          <div class="info-section">
            <div class="info-card">
              <h2 class="info-title">Jadi Event Creator di NIKETS!</h2>
              <p class="info-subtitle">Bikin konser lu sendiri, jual tiket, dan kelola semuanya dengan mudah.</p>
              
              <div class="benefits-list">
                <div class="benefit-item">
                  <div class="benefit-icon">🎫</div>
                  <div class="benefit-content">
                    <h3>Kelola Tiket Gampang</h3>
                    <p>Dashboard simpel buat kelola event, tiket, dan penjualan</p>
                  </div>
                </div>
                <div class="benefit-item">
                  <div class="benefit-icon">📊</div>
                  <div class="benefit-content">
                    <h3>Laporan Real-time</h3>
                    <p>Liat penjualan, analitik, dan laporan langsung dari dashboard</p>
                  </div>
                </div>
                <div class="benefit-item">
                  <div class="benefit-icon">💰</div>
                  <div class="benefit-content">
                    <h3>Pembayaran Cepat</h3>
                    <p>Dana masuk langsung ke rekening, nggak ribet</p>
                  </div>
                </div>
                <div class="benefit-item">
                  <div class="benefit-icon">🎨</div>
                  <div class="benefit-content">
                    <h3>Branding Sendiri</h3>
                    <p>Customize halaman event sesuai brand lu</p>
                  </div>
                </div>
              </div>

              <div class="testimonial">
                <div class="testimonial-content">
                  <p>"Platform paling gampang buat jual tiket konser. Revenue naik 3x sejak pake NIKETS!"</p>
                  <div class="testimonial-author">
                    <div class="author-avatar">EO</div>
                    <div class="author-info">
                      <div class="author-name">Event Organizer</div>
                      <div class="author-role">Jakarta Music Festival</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Side: Form -->
          <div class="form-section">
            <div class="form-card">
              <div class="form-header">
                <h1 class="form-title">Daftar Event Creator</h1>
                <p class="form-subtitle">Isi form di bawah, kita bakal verifikasi dalam 24 jam</p>
              </div>

              <form @submit.prevent="handleSubmit" class="register-form">
                <!-- Personal Information -->
                <div class="form-group-section">
                  <div class="section-header">
                    <div class="section-icon icon-orange">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <h3 class="section-title">Info Pribadi</h3>
                  </div>

                  <div class="form-row">
                    <div class="form-group">
                      <label>Nama Lengkap *</label>
                      <input
                        type="text"
                        v-model="formData.fullName"
                        placeholder="Masukin nama lengkap lu"
                        required
                        class="form-input"
                      />
                    </div>
                    <div class="form-group">
                      <label>Email *</label>
                      <input
                        type="email"
                        v-model="formData.email"
                        placeholder="email@example.com"
                        required
                        class="form-input"
                      />
                    </div>
                  </div>

                  <div class="form-row">
                    <div class="form-group">
                      <label>No. HP *</label>
                      <input
                        type="tel"
                        v-model="formData.phone"
                        placeholder="0812-3456-7890"
                        required
                        class="form-input"
                      />
                    </div>
                    <div class="form-group">
                      <label>Kota *</label>
                      <select v-model="formData.city" required class="form-input">
                        <option value="">Pilih kota</option>
                        <option value="Jakarta">Jakarta</option>
                        <option value="Bandung">Bandung</option>
                        <option value="Bali">Bali</option>
                        <option value="Surabaya">Surabaya</option>
                        <option value="Yogyakarta">Yogyakarta</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>
                  </div>
                </div>

                <!-- Organization Information -->
                <div class="form-group-section">
                  <div class="section-header">
                    <div class="section-icon icon-purple">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                    </div>
                    <h3 class="section-title">Info Organisasi</h3>
                  </div>

                  <div class="form-group">
                    <label>Nama Organisasi / Event Organizer *</label>
                    <input
                      type="text"
                      v-model="formData.organization"
                      placeholder="Nama perusahaan atau EO lu"
                      required
                      class="form-input"
                    />
                  </div>

                  <div class="form-group">
                    <label>Website / Social Media</label>
                    <input
                      type="url"
                      v-model="formData.website"
                      placeholder="https://website.com atau @instagram"
                      class="form-input"
                    />
                  </div>

                  <div class="form-group">
                    <label>Deskripsi Organisasi</label>
                    <textarea
                      v-model="formData.description"
                      placeholder="Ceritain tentang organisasi atau EO lu..."
                      rows="4"
                      class="form-input form-textarea"
                    ></textarea>
                  </div>
                </div>

                <!-- Experience -->
                <div class="form-group-section">
                  <div class="section-header">
                    <div class="section-icon icon-green">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                      </svg>
                    </div>
                    <h3 class="section-title">Pengalaman</h3>
                  </div>

                  <div class="form-group">
                    <label>Berapa kali lu udah organize event? *</label>
                    <select v-model="formData.experience" required class="form-input">
                      <option value="">Pilih pengalaman</option>
                      <option value="0">Baru mulai (0 event)</option>
                      <option value="1-5">1-5 event</option>
                      <option value="6-20">6-20 event</option>
                      <option value="21-50">21-50 event</option>
                      <option value="50+">50+ event (pro banget!)</option>
                    </select>
                  </div>

                  <div class="form-group">
                    <label>Jenis Event yang Lu Organize</label>
                    <div class="checkbox-group">
                      <label class="checkbox-label">
                        <input type="checkbox" v-model="formData.eventTypes" value="Concert" />
                        <span>Concert</span>
                      </label>
                      <label class="checkbox-label">
                        <input type="checkbox" v-model="formData.eventTypes" value="Festival" />
                        <span>Festival</span>
                      </label>
                      <label class="checkbox-label">
                        <input type="checkbox" v-model="formData.eventTypes" value="Sports" />
                        <span>Sports</span>
                      </label>
                      <label class="checkbox-label">
                        <input type="checkbox" v-model="formData.eventTypes" value="Workshop" />
                        <span>Workshop</span>
                      </label>
                      <label class="checkbox-label">
                        <input type="checkbox" v-model="formData.eventTypes" value="Other" />
                        <span>Lainnya</span>
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Terms & Agreement -->
                <div class="form-group-section">
                  <label class="checkbox-agreement">
                    <input
                      type="checkbox"
                      v-model="formData.agreeTerms"
                      required
                    />
                    <span>
                      Saya setuju dengan <a href="#" class="link">Syarat & Ketentuan</a> dan 
                      <a href="#" class="link">Kebijakan Privasi</a> NIKETS *
                    </span>
                  </label>
                </div>

                <!-- Submit Button -->
                <button type="submit" class="btn-submit" :disabled="isSubmitting">
                  <span v-if="!isSubmitting">Gas Daftar!</span>
                  <span v-else>Lagi proses...</span>
                </button>

                <p class="form-footer">
                  Udah punya akun? <router-link to="/login" class="link">Login di sini</router-link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useLoading } from '../composables/useLoading'

const router = useRouter()
const { showLoading, hideLoading } = useLoading()

const isSubmitting = ref(false)

const formData = ref({
  fullName: '',
  email: '',
  phone: '',
  city: '',
  organization: '',
  website: '',
  description: '',
  experience: '',
  eventTypes: [],
  agreeTerms: false
})

function handleSubmit() {
  if (isSubmitting.value) return

  isSubmitting.value = true
  showLoading('Ngecek data lu...')

  // Simulate API call
  setTimeout(() => {
    hideLoading()
    isSubmitting.value = false
    
    // Show success message
    alert('Pendaftaran berhasil! Tim NIKETS bakal hubungi lu dalam 24 jam untuk verifikasi. Makasih udah percaya sama NIKETS! 🎉')
    
    // Redirect to login or dashboard
    router.push('/login')
  }, 2000)
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  background-color: var(--off-white);
  background-image: 
    radial-gradient(circle at 2px 2px, rgba(0, 0, 0, 0.05) 1px, transparent 0);
  background-size: 40px 40px;
}

/* Main Content */
.register-content {
  padding: 60px 20px;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.register-wrapper {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 60px;
  align-items: start;
}

/* Info Section */
.info-section {
  position: sticky;
  top: 20px;
}

.info-card {
  background-color: var(--white);
  border: 4px solid var(--black);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 8px 8px 0 var(--pastel-blue);
}

.info-title {
  font-family: 'Kalam', cursive;
  font-size: 36px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 12px;
}

.info-subtitle {
  font-family: 'Kalam', cursive;
  font-size: 18px;
  color: var(--dark-gray);
  margin-bottom: 32px;
  line-height: 1.6;
}

.benefits-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 32px;
}

.benefit-item {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.benefit-icon {
  font-size: 32px;
  flex-shrink: 0;
}

.benefit-content h3 {
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 4px;
}

.benefit-content p {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: var(--dark-gray);
  line-height: 1.5;
}

.testimonial {
  background-color: var(--pastel-cream);
  border: 3px solid var(--black);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 4px 4px 0 var(--pastel-orange);
}

.testimonial-content p {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-style: italic;
  color: var(--black);
  margin-bottom: 16px;
  line-height: 1.6;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.author-avatar {
  width: 48px;
  height: 48px;
  background-color: var(--pastel-pink);
  border: 3px solid var(--black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Kalam', cursive;
  font-size: 18px;
  font-weight: 700;
  color: var(--black);
}

.author-name {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 700;
  color: var(--black);
}

.author-role {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--dark-gray);
}

/* Form Section */
.form-section {
  display: flex;
  flex-direction: column;
}

.form-card {
  background-color: var(--white);
  border: 4px solid var(--black);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 8px 8px 0 var(--pastel-pink);
}

.form-header {
  margin-bottom: 32px;
  text-align: center;
}

.form-title {
  font-family: 'Kalam', cursive;
  font-size: 42px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 8px;
}

.form-subtitle {
  font-family: 'Kalam', cursive;
  font-size: 16px;
  color: var(--dark-gray);
}

.register-form {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.form-group-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.section-icon {
  width: 40px;
  height: 40px;
  border: 3px solid var(--black);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--white);
  flex-shrink: 0;
}

.icon-orange {
  background-color: var(--pastel-orange);
}

.icon-purple {
  background-color: var(--pastel-purple);
}

.icon-green {
  background-color: var(--pastel-green);
}

.section-title {
  font-family: 'Kalam', cursive;
  font-size: 24px;
  font-weight: 700;
  color: var(--black);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-family: 'Kalam', cursive;
  font-size: 14px;
  font-weight: 700;
  color: var(--black);
}

.form-input {
  padding: 14px 16px;
  border: 3px solid var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  background-color: var(--white);
  color: var(--black);
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--pastel-orange);
  box-shadow: 0 0 0 4px rgba(255, 184, 140, 0.3);
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Kalam', cursive;
  font-size: 16px;
  font-weight: 600;
  color: var(--black);
  cursor: pointer;
  padding: 8px 16px;
  background-color: var(--pastel-cream);
  border: 2px solid var(--black);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.checkbox-label:hover {
  background-color: var(--pastel-yellow);
  transform: translateY(-2px);
}

.checkbox-label input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--pastel-orange);
}

.checkbox-agreement {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--black);
  cursor: pointer;
}

.checkbox-agreement input[type="checkbox"] {
  width: 20px;
  height: 20px;
  margin-top: 2px;
  cursor: pointer;
  accent-color: var(--pastel-orange);
  flex-shrink: 0;
}

.link {
  color: var(--pastel-orange);
  text-decoration: underline;
  font-weight: 700;
  transition: color 0.3s ease;
}

.link:hover {
  color: var(--accent-orange);
}

.btn-submit {
  padding: 18px 32px;
  background-color: var(--pastel-green);
  color: var(--black);
  border: 4px solid var(--black);
  border-radius: 12px;
  font-family: 'Kalam', cursive;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 4px 4px 0 var(--pastel-blue);
  width: 100%;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 6px 6px 0 var(--pastel-blue);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.form-footer {
  text-align: center;
  font-family: 'Kalam', cursive;
  font-size: 14px;
  color: var(--dark-gray);
  margin-top: 8px;
}

@media (max-width: 1024px) {
  .register-wrapper {
    grid-template-columns: 1fr;
  }
  
  .info-section {
    position: static;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
