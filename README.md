# NIKETS - Platform Tiket Konser Buat Gen Z

Platform tiket konser yang fun, cepat, nggak ribet, dan anti kaku. Dibuat khusus buat Gen Z yang suka konser dan event musik.

## 🎯 Tentang NIKETS

NIKETS (ni-kets) adalah platform tiket konser yang playful dari kata "tickets". Platform ini dirancang khusus buat Gen Z dengan value utama:
- ⚡ Cepat dapet tiket
- 🎨 UI fun dengan doodle aesthetic
- 🔥 FOMO-friendly
- 👥 Temenan, bukan korporat

## 🚀 Fitur

### Untuk User
- 🔍 **Pencarian & Filter** - Cari konser favorit dengan filter lokasi, genre, dan harga
- 🎫 **Pilih Tiket** - Pilih tiket sesuai vibe lu (VIP, Festival, Tribune)
- 💳 **Checkout** - Proses pembayaran yang mudah dan cepat
- 📱 **E-Ticket** - Dapet tiket digital langsung setelah beli
- 💾 **My Fun** - Simpan konser favorit lu

### Untuk Event Creator
- 📝 **Daftar Jadi Creator** - Registrasi mudah buat event organizer
- 🎪 **Kelola Event** - Dashboard buat kelola event dan tiket
- 📊 **Laporan Real-time** - Liat penjualan dan analitik langsung
- 💰 **Pembayaran Cepat** - Dana masuk langsung ke rekening

## 🛠️ Tech Stack

- **Vue.js 3** - Progressive JavaScript framework
- **Pinia** - State management untuk Vue
- **Vue Router** - Official router untuk Vue.js
- **Vite** - Next generation frontend tooling

## 📦 Instalasi

1. Clone repository ini
```bash
git clone <repository-url>
cd platform-event/frontend
```

2. Install dependencies
```bash
npm install
```

3. Jalankan development server
```bash
npm run dev
```

4. Build untuk production
```bash
npm run build
```

## 🎨 Design System

### Color Palette (Pastel)
- **Orange**: `#FFB88C` - Primary accent
- **Blue**: `#A8D8EA` - Secondary accent
- **Yellow**: `#FFF9C4` - Highlights
- **Green**: `#C5E1A5` - Success states
- **Pink**: `#F8BBD0` - Special elements
- **Purple**: `#E1BEE7` - Premium features

### Typography
- **Headings**: Kalam (Hand-drawn style)
- **Body**: Kalam (Maintains doodle aesthetic)

### Design Principles
- Hand-drawn / imperfect aesthetic
- Thick black borders (3-4px)
- Box shadows dengan pastel colors
- Playful, energetic, sedikit absurd

## 📁 Struktur Project

```
frontend/
├── src/
│   ├── components/      # Reusable components
│   │   ├── Header.vue
│   │   ├── Sidebar.vue
│   │   ├── EventCard.vue
│   │   ├── Loading.vue
│   │   ├── EmailSignupFooter.vue
│   │   └── BottomFooter.vue
│   ├── pages/          # Page components
│   │   ├── Home.vue
│   │   ├── Explore.vue
│   │   ├── Concerts.vue
│   │   ├── MyFun.vue
│   │   ├── EventDetail.vue
│   │   ├── TicketSelection.vue
│   │   ├── Checkout.vue
│   │   ├── CheckoutSuccess.vue
│   │   ├── EventCreatorRegister.vue
│   │   └── EventCreatorLogin.vue
│   ├── stores/         # Pinia stores
│   │   ├── events.js
│   │   └── loading.js
│   ├── composables/    # Reusable composables
│   │   └── useLoading.js
│   ├── utils/          # Utility functions
│   │   └── formatters.js
│   ├── router/         # Vue Router
│   │   └── index.js
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
└── vite.config.js
```

## 🎯 Routes

- `/` - Home page dengan featured events
- `/explore` - Halaman utama discovery dengan filter
- `/concerts` - Halaman khusus konser
- `/my-fun` - Konser yang disimpan user
- `/event/:id` - Detail event
- `/event/:id/tickets` - Pilih tiket
- `/event/:id/checkout` - Checkout & pembayaran
- `/event/:id/success` - Konfirmasi pembelian
- `/event-creator/register` - Daftar jadi event creator
- `/event-creator/login` - Login event creator

## 🧩 Komponen Utama

### Header
Header global dengan logo, search bar, dan navigation. Muncul di semua halaman.

### Sidebar
Filter panel untuk lokasi, genre, dan harga range.

### EventCard
Komponen reusable buat display event dengan image, date badge, style tag, dan pricing.

### Loading
Global loading component dengan doodle animation yang muncul saat loading state aktif.

## 💾 State Management

### Events Store
Mengelola:
- Data events
- Search query
- Filter state (location, style, price)
- Category selection
- Sort preferences

### Loading Store
Mengelola:
- Global loading state
- Loading messages

## 🎨 Utility Functions

Semua fungsi formatting tersedia di `utils/formatters.js`:
- `formatPrice()` - Format harga dengan prefix dan options
- `formatDate()` - Format tanggal singkat
- `formatFullDate()` - Format tanggal lengkap dengan hari
- `formatDateRange()` - Format range tanggal
- `getEventYear()` - Ambil tahun dari tanggal
- `formatEventDate()` - Format tanggal untuk event display

## 🚀 Development

### Menjalankan Development Server
```bash
npm run dev
```
Server akan berjalan di `http://localhost:3000`

### Build Production
```bash
npm run build
```
Output akan ada di folder `dist/`

### Preview Production Build
```bash
npm run preview
```

## 📝 Notes

- Semua copywriting menggunakan bahasa Indonesia casual (Gen Z style)
- Design menggunakan pastel color palette
- Aesthetic hand-drawn / doodle style
- Responsive design untuk semua device

## 📄 License

© 2024 NIKETS. Dibuat dengan doodle & cinta.
