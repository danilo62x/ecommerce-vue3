<template>
  <div v-if="orders.orders.length === 0" class="surface-card rounded-2xl border">
    <EmptyState icon="package" :title="t('account.noOrders')" :description="t('account.noOrdersDesc')">
      <template #action>
        <RouterLink to="/produtos" class="rounded-lg bg-brand-500 px-6 py-3 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('cart.continueShopping') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="space-y-4">
    <div v-for="o in orders.orders" :key="o.id" class="surface-card overflow-hidden rounded-2xl border">
      <button
        type="button"
        class="flex w-full items-center justify-between gap-4 p-5 text-left"
        @click="expanded = expanded === o.id ? null : o.id"
      >
        <div>
          <p class="font-semibold text-heading">{{ o.id }}</p>
          <p class="text-xs text-muted">
            {{ t('account.orderDate') }}: {{ new Date(o.createdAt).toLocaleDateString(lang) }} ·
            {{ t('account.orderItems', o.items.length) }}
          </p>
        </div>
        <div class="flex items-center gap-3">
          <span :class="`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_COLOR[o.status]}`">
            {{ t(`account.orderStatus.${o.status}`) }}
          </span>
          <span class="font-semibold text-heading">{{ formatPrice(o.total, lang) }}</span>
          <IconBase :name="expanded === o.id ? 'chevron-down' : 'chevron-right'" :size="18" class="text-muted" />
        </div>
      </button>

      <div v-if="expanded === o.id" class="border-t border-themed p-5">
        <!-- Timeline -->
        <div class="mb-6">
          <p class="mb-3 text-sm font-medium text-heading">{{ t('account.timeline') }}</p>
          <div class="flex items-center">
            <div v-for="(s, i) in STATUS_FLOW" :key="s" class="flex flex-1 items-center last:flex-none">
              <div class="flex flex-col items-center gap-1.5">
                <span
                  :class="`flex h-8 w-8 items-center justify-center rounded-full text-xs ${
                    i <= STATUS_FLOW.indexOf(o.status) ? 'bg-success-500 text-white' : 'border border-themed text-muted'
                  }`"
                >
                  <IconBase v-if="i <= STATUS_FLOW.indexOf(o.status)" name="check" :size="14" />
                  <template v-else>{{ i + 1 }}</template>
                </span>
                <span class="hidden text-[10px] text-muted sm:block">{{ t(`account.orderStatus.${s}`) }}</span>
              </div>
              <span
                v-if="i < STATUS_FLOW.length - 1"
                :class="`mx-2 h-px flex-1 ${i < STATUS_FLOW.indexOf(o.status) ? 'bg-success-500' : 'bg-gray-200 dark:bg-gray-700'}`"
              />
            </div>
          </div>
        </div>

        <!-- Items -->
        <div class="space-y-3">
          <div v-for="item in o.items" :key="item.id" class="flex items-center gap-3">
            <img :src="item.image" :alt="item.name" class="h-12 w-12 rounded-lg border border-themed object-cover" />
            <div class="flex-1 text-sm">
              <p class="text-heading">{{ item.name }}</p>
              <p class="text-xs text-muted">×{{ item.qty }}</p>
            </div>
            <span class="text-sm text-heading">{{ formatPrice(item.price * item.qty, lang) }}</span>
          </div>
        </div>
        <p class="mt-4 text-xs text-muted">
          <IconBase name="map-pin" :size="13" class="mr-1 inline" />
          {{ o.shippingAddress }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useOrdersStore, type OrderStatus } from '@/stores/orders'
import { formatPrice } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const STATUS_FLOW: OrderStatus[] = ['placed', 'paid', 'shipped', 'delivered']

const STATUS_COLOR: Record<OrderStatus, string> = {
  placed: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500',
  paid: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
  shipped: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500',
  delivered: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500',
}

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const orders = useOrdersStore()
const expanded = ref<string | null>(orders.orders[0]?.id ?? null)
</script>
