import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface CartItem {
  id: string // unique per product + variant combo
  productId: number
  slug: string
  name: string
  price: number
  image: string
  color?: string
  size?: string
  qty: number
  stock: number
}

export interface Coupon {
  code: string
  /** discount as a fraction, e.g. 0.1 = 10% */
  percent: number
}

/** Demo coupons. A converter should keep these visible in the cart help text. */
export const COUPONS: Record<string, Coupon> = {
  DEMO10: { code: 'DEMO10', percent: 0.1 },
  LOJA20: { code: 'LOJA20', percent: 0.2 },
}

const FREE_SHIPPING_THRESHOLD = 299
const FLAT_SHIPPING = 24.9

function itemKey(productId: number, color?: string, size?: string): string {
  return [productId, color ?? '', size ?? ''].join('|')
}

export const useCartStore = defineStore(
  'shop-cart',
  () => {
    const items = ref<CartItem[]>([])
    const coupon = ref<Coupon | null>(null)

    const count = computed(() => items.value.reduce((sum, i) => sum + i.qty, 0))
    const subtotal = computed(() => items.value.reduce((sum, i) => sum + i.price * i.qty, 0))
    const discount = computed(() => (coupon.value ? subtotal.value * coupon.value.percent : 0))
    const shipping = computed(() => {
      const sub = subtotal.value
      if (sub === 0 || sub >= FREE_SHIPPING_THRESHOLD) return 0
      return FLAT_SHIPPING
    })
    const total = computed(() => Math.max(0, subtotal.value - discount.value + shipping.value))

    function addItem(item: Omit<CartItem, 'id' | 'qty'>, qty = 1) {
      const id = itemKey(item.productId, item.color, item.size)
      const existing = items.value.find((i) => i.id === id)
      if (existing) {
        existing.qty = Math.min(existing.stock, existing.qty + qty)
      } else {
        items.value.push({ ...item, id, qty: Math.min(item.stock, qty) })
      }
    }
    function removeItem(id: string) {
      items.value = items.value.filter((i) => i.id !== id)
    }
    function setQty(id: string, qty: number) {
      const item = items.value.find((i) => i.id === id)
      if (item) item.qty = Math.max(1, Math.min(item.stock, qty))
    }
    function increment(id: string) {
      const item = items.value.find((i) => i.id === id)
      if (item) setQty(id, item.qty + 1)
    }
    function decrement(id: string) {
      const item = items.value.find((i) => i.id === id)
      if (item) setQty(id, item.qty - 1)
    }
    function clear() {
      items.value = []
      coupon.value = null
    }
    function applyCoupon(code: string): boolean {
      const found = COUPONS[code.trim().toUpperCase()]
      if (!found) return false
      coupon.value = found
      return true
    }
    function removeCoupon() {
      coupon.value = null
    }

    return {
      items,
      coupon,
      count,
      subtotal,
      discount,
      shipping,
      total,
      addItem,
      removeItem,
      setQty,
      increment,
      decrement,
      clear,
      applyCoupon,
      removeCoupon,
    }
  },
  {
    persist: {
      pick: ['items', 'coupon'],
    },
  }
)

export const FREE_SHIPPING = FREE_SHIPPING_THRESHOLD
