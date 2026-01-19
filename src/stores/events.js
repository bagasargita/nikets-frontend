import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useEventsStore = defineStore('events', () => {
  // State
  const events = ref([
    {
      id: 1,
      title: 'Jakarta Rock Jam',
      location: 'Istora Senayan',
      city: 'Jakarta',
      date: '2024-10-24',
      price: 450000,
      style: 'Rock',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=300&fit=crop',
      description: 'An electrifying rock concert featuring top Indonesian bands'
    },
    {
      id: 2,
      title: 'Midnight Groove',
      location: 'Motion Blue',
      city: 'Jakarta',
      date: '2024-11-12',
      price: 250000,
      style: 'Jazz',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
      description: 'Smooth jazz night with intimate performances'
    },
    {
      id: 3,
      title: 'Tropical Beats',
      location: 'GWK Park, Bali',
      city: 'Bali',
      date: '2024-12-05',
      price: 750000,
      style: 'Pop',
      image: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?w=400&h=300&fit=crop',
      description: 'Outdoor music festival with island vibes'
    },
    {
      id: 4,
      title: 'Indie Night Out',
      location: 'Gedung Kesenian Jakarta',
      city: 'Jakarta',
      date: '2024-10-28',
      price: 300000,
      style: 'Indie',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop',
      description: 'Discover the best indie artists in town'
    },
    {
      id: 5,
      title: 'Bandung Pop Festival',
      location: 'Gedung Sate',
      city: 'Bandung',
      date: '2024-11-15',
      price: 500000,
      style: 'Pop',
      image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&h=300&fit=crop',
      description: 'A celebration of pop music in the heart of Bandung'
    },
    {
      id: 6,
      title: 'Jazz Under the Stars',
      location: 'Bali Beach Club',
      city: 'Bali',
      date: '2024-11-20',
      price: 400000,
      style: 'Jazz',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=300&fit=crop',
      description: 'Romantic jazz evening by the beach'
    },
    {
      id: 7,
      title: 'Rock the City',
      location: 'Ancol Beach',
      city: 'Jakarta',
      date: '2024-11-01',
      price: 600000,
      style: 'Rock',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
      description: 'Epic rock concert by the sea'
    },
    {
      id: 8,
      title: 'Indie Vibes Festival',
      location: 'Dago Tea House',
      city: 'Bandung',
      date: '2024-11-08',
      price: 350000,
      style: 'Indie',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop',
      description: 'Chill indie music in a cozy atmosphere'
    }
  ])

  const searchQuery = ref('')
  const selectedLocation = ref('Everywhere')
  const selectedStyles = ref(['Pop'])
  const priceRange = ref([0, 5000000])
  const selectedCategory = ref('Everything')
  const sortBy = ref('Popular Stuff')

  // Getters
  const filteredEvents = computed(() => {
    let filtered = [...events.value]

    // Search filter
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query)
      )
    }

    // Location filter
    if (selectedLocation.value !== 'Everywhere') {
      filtered = filtered.filter(event => event.city === selectedLocation.value)
    }

    // Style filter
    if (selectedStyles.value.length > 0) {
      filtered = filtered.filter(event => selectedStyles.value.includes(event.style))
    }

    // Price filter
    filtered = filtered.filter(event =>
      event.price >= priceRange.value[0] && event.price <= priceRange.value[1]
    )

    // Category filter
    if (selectedCategory.value === 'Today') {
      const today = new Date().toISOString().split('T')[0]
      filtered = filtered.filter(event => event.date === today)
    } else if (selectedCategory.value === 'Weekend') {
      const today = new Date()
      const weekendStart = new Date(today)
      weekendStart.setDate(today.getDate() + (6 - today.getDay()))
      const weekendEnd = new Date(weekendStart)
      weekendEnd.setDate(weekendStart.getDate() + 1)
      
      filtered = filtered.filter(event => {
        const eventDate = new Date(event.date)
        return eventDate >= weekendStart && eventDate <= weekendEnd
      })
    }

    // Sort
    if (sortBy.value === 'Popular Stuff') {
      filtered.sort((a, b) => b.price - a.price) // Higher price = more popular
    } else if (sortBy.value === 'Price: Low to High') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy.value === 'Price: High to Low') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy.value === 'Date: Soonest') {
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date))
    }

    return filtered
  })

  // Actions
  function setSearchQuery(query) {
    searchQuery.value = query
  }

  function setSelectedLocation(location) {
    selectedLocation.value = location
  }

  function toggleStyle(style) {
    const index = selectedStyles.value.indexOf(style)
    if (index > -1) {
      selectedStyles.value.splice(index, 1)
    } else {
      selectedStyles.value.push(style)
    }
  }

  function setPriceRange(range) {
    priceRange.value = range
  }

  function setSelectedCategory(category) {
    selectedCategory.value = category
  }

  function setSortBy(sort) {
    sortBy.value = sort
  }

  return {
    events,
    searchQuery,
    selectedLocation,
    selectedStyles,
    priceRange,
    selectedCategory,
    sortBy,
    filteredEvents,
    setSearchQuery,
    setSelectedLocation,
    toggleStyle,
    setPriceRange,
    setSelectedCategory,
    setSortBy
  }
})
