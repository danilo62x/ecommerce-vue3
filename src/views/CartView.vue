<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb :items="[{ label: t('breadcrumb.home'), to: '/' }, { label: t('cart.title') }]" />
    <h1 class="mb-8 mt-4 text-2xl font-bold text-heading sm:text-3xl">{{ t('cart.title') }}</h1>

    <EmptyState v-if="cart.items.length === 0" icon="cart" :title="t('cart.empty')" :description="t('cart.emptyDesc')">
      <template #action>
        <RouterLink
          to="/produtos"
          class="rounded-lg bg-brand-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-600"
        >
          {{ t('cart.continueShopping') }}
        </RouterLink>
      </template>
    </EmptyState>

    <div v-else class="grid gap-8 lg:grid-cols-[1fr_360px]">
      <!-- Items -->
      <div class="space-y-4">
        <div
          v-if="remainingFree > 0"
          class="flex items-center gap-2 rounded-xl border border-themed bg-brand-50 px-4 py-3 text-sm text-brand-700 dark:bg-brand-500/10 dark:text-brand-400"
        >
          <IconBase name="truck" :size="18" />
          {{ t('cart.freeShippingHint', { amount: formatPrice(remainingFree, lang) }) }}
        </div>
        <div v-for="item in cart.items" :key="item.id" class="surface-card flex gap-4 rounded-2xl border p-4">
          <RouterLink :to="`/produto/${item.slug}`" class="shrink-0">
            <img
              :src="item.image"
              :alt="item.name"
              class="h-24 w-24 rounded-xl border border-themed object-cover sm:h-28 sm:w-28"
            />
          </RouterLink>
          <div class="flex flex-1 flex-col">
            <div class="flex justify-between gap-3">
              <div>
                <RouterLink :to="`/produto/${item.slug}`" class="font-medium text-heading hover:text-brand-600">
                  {{ item.name }}
                </RouterLink>
                <p v-if="item.color || item.size" class="mt-1 text-xs text-muted">
                  {{ [item.size, item.color].filter(Boolean).join(' · ') }}
                </p>
              </div>
              <button
                type="button"
                class="h-fit text-gray-400 hover:text-error-500"
                :aria-label="t('common.remove')"
                @click="removeItem(item.id)"
              >
                <IconBase name="trash" :size="18" />
              </button>
            </div>
            <div class="mt-auto flex items-center justify-between pt-3">
              <QuantityStepper :value="item.qty" :max="item.stock" @change="(q) => cart.setQty(item.id, q)" />
              <span class="font-semibold text-heading">{{ formatPrice(item.price * item.qty, lang) }}</span>
            </div>
          </div>
        </div>
        <RouterLink to="/produtos" class="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700">
          <IconBase name="arrow-left" :size="16" />
          {{ t('cart.continueShopping') }}
        </RouterLink>
      </div>

      <!-- Summary -->
      <div>
        <div class="surface-card sticky top-32 rounded-2xl border p-6">
          <h2 class="text-lg font-semibold text-heading">{{ t('cart.summary') }}</h2>

          <!-- Coupon -->
          <div class="mt-5">
            <label class="mb-1.5 block text-sm font-medium text-heading">{{ t('cart.coupon') }}</label>
            <div
              v-if="cart.coupon"
              class="flex items-center justify-between rounded-lg border border-success-200 bg-success-50 px-3 py-2.5 text-sm dark:border-success-500/30 dark:bg-success-500/10"
            >
              <span class="font-medium text-success-700 dark:text-success-500">{{ cart.coupon.code }}</span>
              <button type="button" class="text-success-700 hover:text-error-500" @click="cart.removeCoupon()">
                <IconBase name="x" :size="16" />
              </button>
            </div>
            <div v-else class="flex gap-2">
              <input
                v-model="code"
                :placeholder="t('cart.couponPlaceholder')"
                class="h-10 flex-1 rounded-lg border border-themed bg-transparent px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
              />
              <button
                type="button"
                class="h-10 rounded-lg border border-themed px-4 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
                @click="handleApply"
              >
                {{ t('cart.couponApply') }}
              </button>
            </div>
            <p class="mt-1.5 text-xs text-muted">{{ t('cart.couponHint') }}</p>
          </div>

          <div class="mt-5 space-y-3 border-t border-themed pt-5 text-sm">
            <div class="flex justify-between text-body">
              <span>{{ t('cart.subtotal') }}</span>
              <span>{{ formatPrice(cart.subtotal, lang) }}</span>
            </div>
            <div v-if="cart.discount > 0" class="flex justify-between text-success-600">
              <span>{{ t('cart.discount') }}</span>
              <span>-{{ formatPrice(cart.discount, lang) }}</span>
            </div>
            <div class="flex justify-between text-body">
              <span>{{ t('cart.shipping') }}</span>
              <span>{{ cart.shipping === 0 ? t('cart.shippingFree') : formatPrice(cart.shipping, lang) }}</span>
            </div>
            <div class="flex justify-between border-t border-themed pt-3 text-base font-bold text-heading">
              <span>{{ t('cart.total') }}</span>
              <span>{{ formatPrice(cart.total, lang) }}</span>
            </div>
          </div>

          <RouterLink
            to="/checkout"
            class="mt-6 flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            {{ t('cart.checkout') }}
            <IconBase name="arrow-right" :size="18" />
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore, FREE_SHIPPING } from '@/stores/cart'
import { useUiStore } from '@/stores/ui'
import { formatPrice } from '@/lib/format'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import QuantityStepper from '@/components/ui/QuantityStepper.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const cart = useCartStore()
const ui = useUiStore()

const code = ref('')

function handleApply() {
  if (!code.value.trim()) return
  if (cart.applyCoupon(code.value)) {
    ui.notify(t('cart.couponApplied', { code: code.value.trim().toUpperCase() }), 'success')
    code.value = ''
  } else {
    ui.notify(t('cart.couponInvalid'), 'error')
  }
}

function removeItem(id: string) {
  cart.removeItem(id)
  ui.notify(t('cart.removed'), 'info')
}

const remainingFree = computed(() => FREE_SHIPPING - cart.subtotal)
</script>
