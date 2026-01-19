import { useLoadingStore } from '../stores/loading'

export function useLoading() {
  const loadingStore = useLoadingStore()

  const showLoading = (message) => {
    loadingStore.showLoading(message)
  }

  const hideLoading = () => {
    loadingStore.hideLoading()
  }

  const setMessage = (message) => {
    loadingStore.setLoadingMessage(message)
  }

  return {
    isLoading: loadingStore.isLoading,
    loadingMessage: loadingStore.loadingMessage,
    showLoading,
    hideLoading,
    setMessage
  }
}
