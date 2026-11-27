<template>
  <div class="space-y-6">
    <div class="surface-card rounded-2xl border bg-gradient-to-r from-brand-500 to-brand-600 p-6 text-white">
      <h2 class="text-xl font-bold">{{ t('account.hello', { name: auth.user?.name }) }}</h2>
      <p class="mt-1 text-sm text-white/80">{{ t('account.memberSince') }}</p>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <RouterLink
        v-for="s in stats"
        :key="s.label"
        :to="s.to"
        class="surface-card flex items-center gap-4 rounded-2xl border p-5 transition hover:shadow-theme-md"
      >
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
          <IconBase :name="s.icon" :size="24" />
        </span>
        <div>
          <p class="text-2xl font-bold text-heading">{{ s.value }}</p>
          <p class="text-sm text-muted">{{ t(s.label) }}</p>
        </div>
      </RouterLink>
    </div>

    <div class="surface-card rounded-2xl border p-6">
      <div class="mb-4 flex items-center justify-between">
        <h3 class="font-semibold text-heading">{{ t('account.recentOrders') }}</h3>
        <RouterLink to="/conta/pedidos" class="text-sm font-medium text-brand-600 hover:text-brand-700">
          {{ t('common.viewAll') }}
        </RouterLink>
      </div>
      <EmptyState
        v-if="orders.orders.length === 0"
        icon="package"
        :title="t('account.noOrders')"
        :description="t('account.noOrdersDesc')"
      />
      <div v-else class="space-y-3">
        <div v-for="o in orders.orders.slice(0, 3)" :key="o.id" class="flex items-center justify-between rounded-xl border border-themed p-4">
          <div>
            <p class="font-medium text-heading">{{ o.id }}</p>
            <p class="text-xs text-muted">{{ new Date(o.createdAt).toLocaleDateString(lang) }}</p>
          </div>
          <span class="font-semibold text-heading">{{ formatPrice(o.total, lang) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useOrdersStore } from '@/stores/orders'
import { useWishlistStore } from '@/stores/wishlist'
import { formatPrice } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const auth = useAuthStore()
const orders = useOrdersStore()
const wishlist = useWishlistStore()

const stats = computed(() => [
  { icon: 'package', label: 'account.stats.orders', value: orders.orders.length, to: '/conta/pedidos' },
  { icon: 'heart', label: 'account.stats.wishlist', value: wishlist.ids.length, to: '/conta/favoritos' },
  { icon: 'map-pin', label: 'account.stats.addresses', value: auth.user?.addresses.length ?? 0, to: '/conta/enderecos' },
])
</script>
