import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: number
  message: string
  type: ToastType
  duration: number
}

let toastId = 0

export const useUiStore = defineStore(
  'shop-ui',
  () => {
    const darkMode = ref(false)
    const cartDrawerOpen = ref(false)
    const toasts = ref<Toast[]>([])

    function toggleDarkMode() {
      darkMode.value = !darkMode.value
      applyTheme()
    }
    function setDarkMode(val: boolean) {
      darkMode.value = val
      applyTheme()
    }
    function applyTheme() {
      const root = document.documentElement
      if (darkMode.value) root.classList.add('dark')
      else root.classList.remove('dark')
    }
    function openCartDrawer() {
      cartDrawerOpen.value = true
    }
    function closeCartDrawer() {
      cartDrawerOpen.value = false
    }
    function notify(message: string, type: ToastType = 'info', duration = 3500) {
      const id = ++toastId
      toasts.value.push({ id, message, type, duration })
      setTimeout(() => dismissToast(id), duration)
    }
    function notifySuccess(message: string) {
      notify(message, 'success')
    }
    function notifyError(message: string) {
      notify(message, 'error')
    }
    function notifyWarning(message: string) {
      notify(message, 'warning')
    }
    function dismissToast(id: number) {
      toasts.value = toasts.value.filter((t) => t.id !== id)
    }

    return {
      darkMode,
      cartDrawerOpen,
      toasts,
      toggleDarkMode,
      setDarkMode,
      applyTheme,
      openCartDrawer,
      closeCartDrawer,
      notify,
      notifySuccess,
      notifyError,
      notifyWarning,
      dismissToast,
    }
  },
  {
    persist: { pick: ['darkMode'] },
  }
)
