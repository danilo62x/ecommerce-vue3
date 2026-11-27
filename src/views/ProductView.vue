<template>
  <NotFoundView v-if="!product" />
  <div v-else class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('breadcrumb.home'), to: '/' },
        { label: t('common.products'), to: '/produtos' },
        { label: t(`categories.${product.category}.name`), to: `/categoria/${product.category}` },
        { label: product.name },
      ]"
    />

    <div class="mt-6 grid gap-10 lg:grid-cols-2">
      <!-- Gallery -->
      <div>
        <div class="overflow-hidden rounded-2xl border border-themed bg-gray-100 dark:bg-gray-800">
          <img :src="images[activeImg]" :alt="product.name" class="aspect-square w-full object-cover" />
        </div>
        <div class="mt-4 grid grid-cols-4 gap-3">
          <button
            v-for="(img, i) in images"
            :key="img"
            type="button"
            :class="`overflow-hidden rounded-xl border-2 transition ${
              i === activeImg ? 'border-brand-500' : 'border-themed hover:border-brand-300'
            }`"
            @click="activeImg = i"
          >
            <img :src="img" :alt="`${product.name} ${i + 1}`" class="aspect-square w-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Info -->
      <div>
        <p class="text-sm font-medium uppercase tracking-wide text-muted">{{ product.brand }}</p>
        <h1 class="mt-1 text-2xl font-bold text-heading sm:text-3xl">{{ product.name }}</h1>
        <div class="mt-3 flex items-center gap-3">
          <RatingStars :rating="product.rating" show-value />
          <span class="text-sm text-muted">{{ t('product.reviews', product.reviewsCount) }}</span>
        </div>

        <div class="mt-5">
          <PriceTag :price="product.price" :price-old="product.priceOld" size="lg" show-badge />
        </div>

        <span :class="`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${stockLabel.cls}`">
          <IconBase :name="outOfStock ? 'x' : 'check'" :size="14" />
          {{ stockLabel.text }}
        </span>

        <!-- Color variants -->
        <div v-if="product.variants.colors.length > 0" class="mt-6">
          <p class="mb-2 text-sm font-medium text-heading">{{ t('product.color') }}</p>
          <div class="flex gap-2">
            <button
              v-for="c in product.variants.colors"
              :key="c"
              type="button"
              :aria-label="c"
              :class="`h-9 w-9 rounded-full border-2 transition ${
                color === c ? 'border-brand-500 ring-2 ring-brand-200' : 'border-themed'
              }`"
              :style="{ backgroundColor: c }"
              @click="color = c"
            />
          </div>
        </div>

        <!-- Size variants -->
        <div v-if="product.variants.sizes.length > 0" class="mt-6">
          <p class="mb-2 text-sm font-medium text-heading">{{ t('product.size') }}</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="s in product.variants.sizes"
              :key="s"
              type="button"
              :class="`flex h-10 min-w-12 items-center justify-center rounded-lg border px-3 text-sm font-medium transition ${
                size === s
                  ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15'
                  : 'border-themed text-body hover:border-brand-300'
              }`"
              @click="size = s"
            >
              {{ s }}
            </button>
          </div>
        </div>

        <!-- Quantity + actions -->
        <div class="mt-7 flex flex-wrap items-center gap-3">
          <QuantityStepper :value="qty" :max="Math.max(1, product.stock)" @change="(q) => (qty = q)" />
          <button
            type="button"
            :disabled="outOfStock"
            class="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
            @click="handleAdd"
          >
            <IconBase name="cart" :size="18" />
            {{ t('product.addToCart') }}
          </button>
          <button
            type="button"
            :aria-label="isWished ? t('product.removeFromWishlist') : t('product.addToWishlist')"
            class="flex h-12 w-12 items-center justify-center rounded-lg border border-themed text-body transition hover:text-error-500"
            @click="wishlist.toggle(product.id)"
          >
            <IconBase :name="isWished ? 'heart-filled' : 'heart'" :size="20" :class="isWished ? 'text-error-500' : ''" />
          </button>
        </div>

        <!-- Trust row -->
        <div class="mt-7 grid grid-cols-3 gap-3 border-t border-themed pt-6 text-center">
          <div v-for="b in TRUST" :key="b.icon" class="flex flex-col items-center gap-1.5">
            <IconBase :name="b.icon" :size="22" class="text-brand-500" />
            <span class="text-xs text-muted">{{ t(b.key) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="mt-14">
      <div class="flex gap-1 border-b border-themed">
        <button
          v-for="tb in (['description', 'specs', 'reviews'] as const)"
          :key="tb"
          type="button"
          :class="`-mb-px border-b-2 px-4 py-3 text-sm font-medium transition ${
            tab === tb ? 'border-brand-500 text-brand-600' : 'border-transparent text-muted hover:text-heading'
          }`"
          @click="tab = tb"
        >
          {{ t(`product.tabs.${tb}`) }}
        </button>
      </div>

      <div class="py-6">
        <p v-if="tab === 'description'" class="max-w-3xl text-sm leading-relaxed text-body">{{ product.description }}</p>

        <div v-else-if="tab === 'specs'" class="max-w-2xl overflow-hidden rounded-xl border border-themed">
          <table class="w-full text-sm">
            <tbody>
              <tr v-for="(spec, i) in product.specs" :key="spec.label" :class="i % 2 ? 'bg-gray-50 dark:bg-gray-900/40' : ''">
                <td class="w-1/3 px-4 py-3 font-medium text-heading">{{ spec.label }}</td>
                <td class="px-4 py-3 text-body">{{ spec.value }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else-if="tab === 'reviews'" class="max-w-3xl space-y-5">
          <div v-for="(r, i) in product.reviews" :key="i" class="surface-card rounded-xl border p-5">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <span class="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 font-semibold text-brand-600 dark:bg-brand-500/15">
                  {{ r.author.charAt(0) }}
                </span>
                <div>
                  <p class="text-sm font-medium text-heading">{{ r.author }}</p>
                  <p class="text-xs text-muted">{{ r.date }}</p>
                </div>
              </div>
              <RatingStars :rating="r.rating" :size="14" />
            </div>
            <p class="mt-3 text-sm text-body">{{ r.comment }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Related -->
    <div v-if="related.length > 0" class="mt-14">
      <SectionHeader :title="t('product.related')" />
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <ProductCard v-for="p in related" :key="p.id" :product="p" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { findProduct, productImages, relatedProducts } from '@/data/products'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useUiStore } from '@/stores/ui'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import PriceTag from '@/components/ui/PriceTag.vue'
import RatingStars from '@/components/ui/RatingStars.vue'
import QuantityStepper from '@/components/ui/QuantityStepper.vue'
import ProductCard from '@/components/product/ProductCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import IconBase from '@/components/ui/IconBase.vue'
import NotFoundView from './NotFoundView.vue'

type Tab = 'description' | 'specs' | 'reviews'

const TRUST = [
  { icon: 'truck', key: 'home.benefits.shippingTitle' },
  { icon: 'shield-check', key: 'home.benefits.secureTitle' },
  { icon: 'refresh', key: 'home.benefits.returnTitle' },
]

const { t } = useI18n()
const route = useRoute()
const cart = useCartStore()
const wishlist = useWishlistStore()
const ui = useUiStore()

const slug = computed(() => (route.params.slug as string) ?? '')
const product = computed(() => findProduct(slug.value))

const activeImg = ref(0)
const color = ref<string | undefined>(product.value?.variants.colors[0])
const size = ref<string | undefined>(product.value?.variants.sizes[0])
const qty = ref(1)
const tab = ref<Tab>('description')

watch(product, (p) => {
  activeImg.value = 0
  color.value = p?.variants.colors[0]
  size.value = p?.variants.sizes[0]
  qty.value = 1
  tab.value = 'description'
})

const images = computed(() => (product.value ? productImages(product.value.slug, 4) : []))
const outOfStock = computed(() => product.value?.stock === 0)
const related = computed(() => (product.value ? relatedProducts(product.value) : []))
const isWished = computed(() => (product.value ? wishlist.ids.includes(product.value.id) : false))

const stockLabel = computed(() => {
  const p = product.value
  if (!p) return { text: '', cls: '' }
  if (p.stock === 0)
    return { text: t('product.outOfStock'), cls: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' }
  if (p.stock <= 10)
    return {
      text: t('product.lowStock', { count: p.stock }),
      cls: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500',
    }
  return { text: t('product.inStock'), cls: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' }
})

function handleAdd() {
  const p = product.value
  if (outOfStock.value || !p) return
  cart.addItem(
    {
      productId: p.id,
      slug: p.slug,
      name: p.name,
      price: p.price,
      image: images.value[0],
      color: color.value,
      size: size.value,
      stock: p.stock,
    },
    qty.value
  )
  ui.notifySuccess(t('product.addedToCart'))
  ui.openCartDrawer()
}
</script>
