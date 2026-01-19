import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useLoadingStore = defineStore('loading', () => {
  const isLoading = ref(false)
  const loadingMessage = ref('Loading...')

  function showLoading(message = 'Loading...') {
    loadingMessage.value = message
    isLoading.value = true
  }

  function hideLoading() {
    isLoading.value = false
    loadingMessage.value = 'Loading...'
  }

  function setLoadingMessage(message) {
    loadingMessage.value = message
  }

  return {
    isLoading,
    loadingMessage,
    showLoading,
    hideLoading,
    setLoadingMessage
  }
})
