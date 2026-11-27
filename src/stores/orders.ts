import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { CartItem } from './cart'

export type OrderStatus = 'placed' | 'paid' | 'shipped' | 'delivered'

export interface Order {
  id: string
  createdAt: string
  items: CartItem[]
  subtotal: number
  discount: number
  shipping: number
  total: number
  payment: 'card' | 'pix' | 'boleto'
  status: OrderStatus
  shippingAddress: string
}

function genOrderId(): string {
  const n = Math.floor(100000 + Math.random() * 900000)
  return `LJ-${n}`
}

export const useOrdersStore = defineStore(
  'shop-orders',
  () => {
    const orders = ref<Order[]>([])
    const lastOrderId = ref<string | null>(null)

    function placeOrder(order: Omit<Order, 'id' | 'createdAt' | 'status'>): string {
      const id = genOrderId()
      const full: Order = {
        ...order,
        id,
        createdAt: new Date().toISOString(),
        status: order.payment === 'card' ? 'paid' : 'placed',
      }
      orders.value = [full, ...orders.value]
      lastOrderId.value = id
      return id
    }
    function getOrder(id: string): Order | undefined {
      return orders.value.find((o) => o.id === id)
    }

    return { orders, lastOrderId, placeOrder, getOrder }
  },
  {
    persist: { pick: ['orders', 'lastOrderId'] },
  }
)
