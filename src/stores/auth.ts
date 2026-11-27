import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Address {
  id: number
  label: string
  recipient: string
  street: string
  number: string
  complement?: string
  district: string
  city: string
  state: string
  zip: string
  isDefault?: boolean
}

export interface User {
  id: number
  name: string
  email: string
  addresses: Address[]
}

/** Suggested demo account shown on the login screen. Any email/password works. */
export const DEMO_CREDENTIALS = { email: 'admin@loja.com', password: 'demo123' }

const DEFAULT_ADDRESS: Address = {
  id: 1,
  label: 'Casa',
  recipient: 'Cliente Demo',
  street: 'Av. das Flores',
  number: '1000',
  complement: 'Apto 42',
  district: 'Centro',
  city: 'São Paulo',
  state: 'SP',
  zip: '01000-000',
  isDefault: true,
}

let addressId = 100

export const useAuthStore = defineStore(
  'shop-auth',
  () => {
    const user = ref<User | null>(null)

    const isAuthenticated = computed(() => user.value !== null)

    // Mock auth: any non-empty email/password logs in.
    async function login(email: string, password: string): Promise<boolean> {
      await new Promise((r) => setTimeout(r, 500))
      if (!email || !password) return false
      const name = email.split('@')[0].replace(/[._-]/g, ' ') || 'Cliente'
      user.value = {
        id: 1,
        name: name.charAt(0).toUpperCase() + name.slice(1),
        email,
        addresses: [DEFAULT_ADDRESS],
      }
      return true
    }
    async function register(name: string, email: string, password: string): Promise<boolean> {
      await new Promise((r) => setTimeout(r, 500))
      if (!name || !email || !password) return false
      user.value = { id: 1, name, email, addresses: [] }
      return true
    }
    function logout() {
      user.value = null
    }
    function addAddress(address: Omit<Address, 'id'>) {
      if (!user.value) return
      const id = ++addressId
      const isFirst = user.value.addresses.length === 0
      user.value.addresses.push({ ...address, id, isDefault: isFirst || address.isDefault })
    }
    function updateAddress(id: number, patch: Partial<Address>) {
      if (!user.value) return
      user.value.addresses = user.value.addresses.map((a) => (a.id === id ? { ...a, ...patch } : a))
    }
    function removeAddress(id: number) {
      if (!user.value) return
      user.value.addresses = user.value.addresses.filter((a) => a.id !== id)
    }

    return {
      user,
      isAuthenticated,
      login,
      register,
      logout,
      addAddress,
      updateAddress,
      removeAddress,
    }
  },
  {
    persist: { pick: ['user'] },
  }
)
