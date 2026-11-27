<template>
  <div :class="`fixed inset-0 z-[60] ${ui.cartDrawerOpen ? '' : 'pointer-events-none'}`" :aria-hidden="!ui.cartDrawerOpen">
    <div
      :class="`absolute inset-0 bg-gray-900/40 transition-opacity ${ui.cartDrawerOpen ? 'opacity-100' : 'opacity-0'}`"
      @click="ui.closeCartDrawer()"
    />
    <aside
      :class="`surface-card absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l shadow-theme-xl transition-transform duration-300 ${
        ui.cartDrawerOpen ? 'translate-x-0' : 'translate-x-full'
      }`"
      role="dialog"
      :aria-label="t('cart.drawerTitle')"
    >
      <div class="flex items-center justify-between border-b border-themed px-5 py-4">
        <h2 class="flex items-center gap-2 text-lg font-semibold text-heading">
          <IconBase name="cart" :size="20" />
          {{ t('cart.drawerTitle') }}
        </h2>
        <button
          type="button"
          class="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:text-heading"
          :aria-label="t('common.close')"
          @click="ui.closeCartDrawer()"
        >
          <IconBase name="x" :size="20" />
        </button>
      </div>

      <div v-if="cart.items.length === 0" class="flex flex-1 items-center justify-center">
        <EmptyState icon="cart" :title="t('cart.empty')" :description="t('cart.emptyDesc')">
          <template #action>
            <button
              type="button"
              class="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-600"
              @click="ui.closeCartDrawer()"
            >
              {{ t('cart.continueShopping') }}
            </button>
          </template>
        </EmptyState>
      </div>

      <template v-else>
        <div class="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <div v-for="item in cart.items" :key="item.id" class="flex gap-3">
            <RouterLink :to="`/produto/${item.slug}`" class="shrink-0" @click="ui.closeCartDrawer()">
              <img :src="item.image" :alt="item.name" class="h-20 w-20 rounded-xl border border-themed object-cover" />
            </RouterLink>
            <div class="flex flex-1 flex-col">
              <div class="flex justify-between gap-2">
                <RouterLink
                  :to="`/produto/${item.slug}`"
                  class="line-clamp-2 text-sm font-medium text-heading hover:text-brand-600"
                  @click="ui.closeCartDrawer()"
                >
                  {{ item.name }}
                </RouterLink>
                <button
                  type="button"
                  class="text-gray-400 hover:text-error-500"
                  :aria-label="t('common.remove')"
                  @click="cart.removeItem(item.id)"
                >
                  <IconBase name="trash" :size="16" />
                </button>
              </div>
              <p v-if="item.color || item.size" class="mt-0.5 text-xs text-muted">
                {{ [item.size, item.color].filter(Boolean).join(' · ') }}
              </p>
              <div class="mt-auto flex items-center justify-between pt-2">
                <QuantityStepper
                  :value="item.qty"
                  :max="item.stock"
                  size="sm"
                  @change="(q) => cart.setQty(item.id, q)"
                />
                <span class="text-sm font-semibold text-heading">{{ formatPrice(item.price * item.qty, lang) }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="border-t border-themed px-5 py-4">
          <div class="mb-4 flex items-center justify-between">
            <span class="text-sm text-muted">{{ t('cart.subtotal') }}</span>
            <span class="text-lg font-bold text-heading">{{ formatPrice(cart.subtotal, lang) }}</span>
          </div>
          <div class="flex flex-col gap-2">
            <RouterLink
              to="/checkout"
              class="flex h-11 items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white transition hover:bg-brand-600"
              @click="ui.closeCartDrawer()"
            >
              {{ t('cart.checkout') }}
            </RouterLink>
            <RouterLink
              to="/carrinho"
              class="flex h-11 items-center justify-center rounded-lg border border-themed text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
              @click="ui.closeCartDrawer()"
            >
              {{ t('cart.viewCart') }}
            </RouterLink>
          </div>
        </div>
      </template>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { computed, watch, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '@/stores/cart'
import { useUiStore } from '@/stores/ui'
import { formatPrice } from '@/lib/format'
import IconBase from '@/components/ui/IconBase.vue'
import QuantityStepper from '@/components/ui/QuantityStepper.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const cart = useCartStore()
const ui = useUiStore()

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') ui.closeCartDrawer()
}

watch(
  () => ui.cartDrawerOpen,
  (open) => {
    if (open) document.addEventListener('keydown', onKey)
    else document.removeEventListener('keydown', onKey)
  }
)

onUnmounted(() => document.removeEventListener('keydown', onKey))
</script>
