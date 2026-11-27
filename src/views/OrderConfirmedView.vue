<template>
  <div v-if="!order" class="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
    <EmptyState icon="package" :title="t('confirmation.noOrder')">
      <template #action>
        <RouterLink to="/produtos" class="rounded-lg bg-brand-500 px-6 py-3 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('confirmation.keepShopping') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
    <div class="text-center">
      <span class="inline-flex h-20 w-20 items-center justify-center rounded-full bg-success-50 text-success-500 dark:bg-success-500/15">
        <IconBase name="check" :size="40" :stroke-width="2.5" />
      </span>
      <h1 class="mt-6 text-2xl font-bold text-heading sm:text-3xl">{{ t('confirmation.title') }}</h1>
      <p class="mx-auto mt-3 max-w-md text-sm text-muted">{{ t('confirmation.subtitle') }}</p>
    </div>

    <div class="surface-card mt-8 rounded-2xl border p-6">
      <div class="flex items-center justify-between border-b border-themed pb-4">
        <span class="text-sm text-muted">{{ t('confirmation.orderNumber') }}</span>
        <span class="text-lg font-bold text-brand-600">{{ order.id }}</span>
      </div>

      <div class="mt-5 space-y-3">
        <div v-for="item in order.items" :key="item.id" class="flex items-center gap-3">
          <img :src="item.image" :alt="item.name" class="h-14 w-14 rounded-lg border border-themed object-cover" />
          <div class="flex-1 text-sm">
            <p class="text-heading">{{ item.name }}</p>
            <p class="text-xs text-muted">×{{ item.qty }}</p>
          </div>
          <span class="text-sm font-medium text-heading">{{ formatPrice(item.price * item.qty, lang) }}</span>
        </div>
      </div>

      <div class="mt-5 flex justify-between border-t border-themed pt-4 text-base font-bold text-heading">
        <span>{{ t('cart.total') }}</span>
        <span>{{ formatPrice(order.total, lang) }}</span>
      </div>
    </div>

    <div class="surface-card mt-6 rounded-2xl border p-6">
      <h2 class="text-base font-semibold text-heading">{{ t('confirmation.nextSteps') }}</h2>
      <ol class="mt-4 space-y-4">
        <li v-for="(s, i) in steps" :key="s" class="flex items-start gap-3">
          <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-600 dark:bg-brand-500/15">
            {{ i + 1 }}
          </span>
          <span class="text-sm text-body">{{ t(`confirmation.${s}`) }}</span>
        </li>
      </ol>
    </div>

    <div class="mt-8 flex flex-col gap-3 sm:flex-row">
      <RouterLink
        to="/conta/pedidos"
        class="flex h-12 flex-1 items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600"
      >
        {{ t('confirmation.viewOrder') }}
      </RouterLink>
      <RouterLink
        to="/produtos"
        class="flex h-12 flex-1 items-center justify-center rounded-lg border border-themed text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
      >
        {{ t('confirmation.keepShopping') }}
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useOrdersStore } from '@/stores/orders'
import { formatPrice } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const ordersStore = useOrdersStore()

const order = computed(() => (ordersStore.lastOrderId ? ordersStore.getOrder(ordersStore.lastOrderId) : undefined))
const steps = ['step1', 'step2', 'step3'] as const
</script>
