<template>
  <div class="space-y-5">
    <h2 class="text-lg font-semibold text-heading">{{ t('account.wishlist') }}</h2>
    <div v-if="items.length === 0" class="surface-card rounded-2xl border">
      <EmptyState icon="heart" :title="t('account.emptyWishlist')" :description="t('account.emptyWishlistDesc')">
        <template #action>
          <RouterLink to="/produtos" class="rounded-lg bg-brand-500 px-6 py-3 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('cart.continueShopping') }}
          </RouterLink>
        </template>
      </EmptyState>
    </div>
    <div v-else class="grid grid-cols-2 gap-4 sm:grid-cols-3">
      <ProductCard v-for="p in items" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useWishlistStore } from '@/stores/wishlist'
import { products } from '@/data/products'
import ProductCard from '@/components/product/ProductCard.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const { t } = useI18n()
const wishlist = useWishlistStore()
const items = computed(() => products.filter((p) => wishlist.ids.includes(p.id)))
</script>
