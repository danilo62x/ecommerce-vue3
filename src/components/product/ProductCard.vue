<template>
  <RouterLink
    v-if="layout === 'list'"
    :to="`/produto/${product.slug}`"
    class="surface-card group flex gap-4 rounded-2xl border p-4 transition hover:shadow-theme-md"
  >
    <div class="relative h-32 w-32 shrink-0 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
      <img :src="image" :alt="product.name" loading="lazy" class="h-full w-full object-cover" />
      <span
        v-if="pct > 0"
        class="absolute left-2 top-2 rounded-full bg-error-500 px-2 py-0.5 text-xs font-semibold text-white"
      >
        -{{ pct }}%
      </span>
    </div>
    <div class="flex flex-1 flex-col">
      <p class="text-xs font-medium uppercase tracking-wide text-muted">{{ product.brand }}</p>
      <h3 class="mt-0.5 font-semibold text-heading group-hover:text-brand-600">{{ product.name }}</h3>
      <RatingStars :rating="product.rating" :count="product.reviewsCount" class-name="mt-1.5" />
      <p class="mt-2 line-clamp-2 text-sm text-muted">{{ product.description }}</p>
      <div class="mt-auto flex items-center justify-between pt-3">
        <PriceTag :price="product.price" :price-old="product.priceOld" />
        <button
          type="button"
          :disabled="outOfStock"
          class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600 disabled:opacity-50"
          @click.prevent="quickAdd"
        >
          <IconBase name="cart" :size="16" />
          {{ outOfStock ? t('product.outOfStock') : t('product.addToCart') }}
        </button>
      </div>
    </div>
  </RouterLink>

  <RouterLink
    v-else
    :to="`/produto/${product.slug}`"
    class="surface-card group flex flex-col overflow-hidden rounded-2xl border transition hover:shadow-theme-md"
  >
    <div class="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
      <img
        :src="image"
        :alt="product.name"
        loading="lazy"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div class="absolute left-3 top-3 flex flex-col gap-1.5">
        <span v-if="pct > 0" class="rounded-full bg-error-500 px-2.5 py-1 text-xs font-semibold text-white">
          -{{ pct }}%
        </span>
        <span v-if="product.isNew" class="rounded-full bg-success-500 px-2.5 py-1 text-xs font-semibold text-white">
          {{ t('common.new') }}
        </span>
        <span
          v-if="product.bestseller && !product.isNew"
          class="rounded-full bg-brand-500 px-2.5 py-1 text-xs font-semibold text-white"
        >
          {{ t('common.bestseller') }}
        </span>
      </div>
      <button
        type="button"
        :aria-label="isWished ? t('product.removeFromWishlist') : t('product.addToWishlist')"
        class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-theme-sm backdrop-blur transition hover:text-error-500 dark:bg-gray-dark/90 dark:text-gray-300"
        @click.prevent="wishlist.toggle(product.id)"
      >
        <IconBase :name="isWished ? 'heart-filled' : 'heart'" :size="18" :class="isWished ? 'text-error-500' : ''" />
      </button>
      <div v-if="outOfStock" class="absolute inset-0 flex items-center justify-center bg-white/60 dark:bg-gray-900/60">
        <span class="rounded-full bg-gray-900/80 px-3 py-1 text-xs font-semibold text-white">
          {{ t('product.outOfStock') }}
        </span>
      </div>
      <button
        v-if="!outOfStock"
        type="button"
        class="absolute inset-x-3 bottom-3 flex h-10 translate-y-2 items-center justify-center gap-2 rounded-lg bg-brand-500 text-sm font-medium text-white opacity-0 shadow-theme-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        @click.prevent="quickAdd"
      >
        <IconBase name="cart" :size="16" />
        {{ t('product.addToCart') }}
      </button>
    </div>
    <div class="flex flex-1 flex-col p-4">
      <p class="text-xs font-medium uppercase tracking-wide text-muted">{{ product.brand }}</p>
      <h3 class="mt-1 line-clamp-2 text-sm font-semibold text-heading group-hover:text-brand-600">
        {{ product.name }}
      </h3>
      <RatingStars :rating="product.rating" :count="product.reviewsCount" :size="14" class-name="mt-2" />
      <div class="mt-3">
        <PriceTag :price="product.price" :price-old="product.priceOld" size="sm" />
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Product } from '@/data/types'
import { productImages } from '@/data/products'
import { discountPercent } from '@/lib/format'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useUiStore } from '@/stores/ui'
import PriceTag from '@/components/ui/PriceTag.vue'
import RatingStars from '@/components/ui/RatingStars.vue'
import IconBase from '@/components/ui/IconBase.vue'

const props = withDefaults(
  defineProps<{
    product: Product
    layout?: 'grid' | 'list'
  }>(),
  { layout: 'grid' }
)

const { t } = useI18n()
const cart = useCartStore()
const wishlist = useWishlistStore()
const ui = useUiStore()

const image = computed(() => productImages(props.product.slug, 1)[0])
const pct = computed(() => discountPercent(props.product.price, props.product.priceOld))
const outOfStock = computed(() => props.product.stock === 0)
const isWished = computed(() => wishlist.ids.includes(props.product.id))

function quickAdd() {
  if (outOfStock.value) return
  cart.addItem(
    {
      productId: props.product.id,
      slug: props.product.slug,
      name: props.product.name,
      price: props.product.price,
      image: image.value,
      color: props.product.variants.colors[0],
      size: props.product.variants.sizes[0],
      stock: props.product.stock,
    },
    1
  )
  ui.notifySuccess(t('product.addedToCart'))
  ui.openCartDrawer()
}
</script>
