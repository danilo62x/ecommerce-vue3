import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useWishlistStore = defineStore(
  'shop-wishlist',
  () => {
    const ids = ref<number[]>([])

    const count = computed(() => ids.value.length)

    function toggle(id: number) {
      ids.value = ids.value.includes(id) ? ids.value.filter((x) => x !== id) : [...ids.value, id]
    }
    function has(id: number): boolean {
      return ids.value.includes(id)
    }
    function remove(id: number) {
      ids.value = ids.value.filter((x) => x !== id)
    }
    function clear() {
      ids.value = []
    }

    return { ids, count, toggle, has, remove, clear }
  },
  {
    persist: { pick: ['ids'] },
  }
)
