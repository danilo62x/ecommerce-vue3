<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900">
      <div class="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10" />
      <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div class="relative">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-600 dark:text-brand-400">
            <IconBase name="zap" :size="14" />
            {{ t('home.heroBadge') }}
          </span>
          <h1 class="mt-5 text-title-sm font-bold leading-tight text-heading sm:text-title-md lg:text-title-lg">
            {{ t('home.heroTitle') }}
          </h1>
          <p class="mt-5 max-w-lg text-base text-muted">{{ t('home.heroSubtitle') }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <RouterLink
              to="/produtos"
              class="flex h-12 items-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white shadow-theme-md transition hover:bg-brand-600"
            >
              <IconBase name="cart" :size="18" />
              {{ t('home.heroCta') }}
            </RouterLink>
            <RouterLink
              to="/produtos?sort=price-asc"
              class="flex h-12 items-center rounded-lg border border-themed bg-white px-6 text-sm font-medium text-body transition hover:bg-gray-50 dark:bg-gray-dark dark:hover:bg-gray-800"
            >
              {{ t('home.heroSecondary') }}
            </RouterLink>
          </div>
        </div>
        <div class="relative hidden lg:block">
          <div class="grid grid-cols-2 gap-4">
            <RouterLink
              v-for="(p, i) in products.slice(0, 4)"
              :key="p.id"
              :to="`/produto/${p.slug}`"
              :class="`overflow-hidden rounded-2xl border border-themed shadow-theme-md ${i % 2 ? 'mt-8' : ''}`"
            >
              <img
                :src="productImages(p.slug)[0]"
                :alt="p.name"
                class="aspect-square w-full object-cover transition hover:scale-105"
              />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Benefits -->
    <section class="border-b border-themed bg-white dark:bg-gray-dark">
      <div class="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div v-for="b in BENEFITS" :key="b.icon" class="flex items-center gap-3">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase :name="b.icon" :size="22" />
          </span>
          <div>
            <p class="text-sm font-semibold text-heading">{{ t(b.titleKey) }}</p>
            <p class="text-xs text-muted">{{ t(b.descKey) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader :title="t('home.featuredCategories')" link-to="/produtos" :link-label="t('common.viewAll')" />
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <CategoryCard v-for="c in categories" :key="c.slug" :category="c" />
      </div>
    </section>

    <!-- Featured products -->
    <section class="bg-white dark:bg-gray-dark">
      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader :title="t('home.featuredProducts')" link-to="/produtos" :link-label="t('common.viewAll')" />
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <ProductCard v-for="p in featured" :key="p.id" :product="p" />
        </div>
      </div>
    </section>

    <!-- Promo banner -->
    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-12 text-white sm:px-12">
        <div class="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10" />
        <div class="relative max-w-lg">
          <p class="text-sm font-semibold uppercase tracking-wide text-white/80">{{ t('nav.deals') }}</p>
          <h2 class="mt-3 text-title-sm font-bold">{{ t('home.bestsellers') }}</h2>
          <RouterLink
            to="/produtos"
            class="mt-6 inline-flex h-11 items-center rounded-lg bg-white px-6 text-sm font-medium text-brand-600 transition hover:bg-gray-100"
          >
            {{ t('home.heroCta') }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Bestsellers -->
    <section class="bg-white dark:bg-gray-dark">
      <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader :title="t('home.bestsellers')" link-to="/produtos?sort=rating" :link-label="t('common.viewAll')" />
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <ProductCard v-for="p in bestsellers" :key="p.id" :product="p" />
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="rounded-3xl border border-themed bg-gray-50 p-8 text-center dark:bg-gray-900/40 sm:p-12">
        <span class="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white">
          <IconBase name="mail" :size="26" />
        </span>
        <h2 class="mt-5 text-2xl font-bold text-heading">{{ t('home.newsletterTitle') }}</h2>
        <p class="mx-auto mt-2 max-w-md text-sm text-muted">{{ t('home.newsletterSubtitle') }}</p>
        <form class="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row" @submit.prevent="subscribe">
          <input
            v-model="email"
            type="email"
            :placeholder="t('home.newsletterPlaceholder')"
            class="h-12 flex-1 rounded-lg border border-themed bg-white px-4 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
          />
          <button
            type="submit"
            class="h-12 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            {{ t('home.newsletterCta') }}
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { categories } from '@/data/categories'
import { products, productImages } from '@/data/products'
import { useUiStore } from '@/stores/ui'
import ProductCard from '@/components/product/ProductCard.vue'
import CategoryCard from '@/components/catalog/CategoryCard.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'
import IconBase from '@/components/ui/IconBase.vue'

const BENEFITS = [
  { icon: 'truck', titleKey: 'home.benefits.shippingTitle', descKey: 'home.benefits.shippingDesc' },
  { icon: 'shield-check', titleKey: 'home.benefits.secureTitle', descKey: 'home.benefits.secureDesc' },
  { icon: 'refresh', titleKey: 'home.benefits.returnTitle', descKey: 'home.benefits.returnDesc' },
  { icon: 'clock', titleKey: 'home.benefits.supportTitle', descKey: 'home.benefits.supportDesc' },
]

const { t } = useI18n()
const ui = useUiStore()
const email = ref('')

const featured = computed(() => products.filter((p) => p.featured).slice(0, 8))
const bestsellers = computed(() => products.filter((p) => p.bestseller).slice(0, 4))

function subscribe() {
  if (!email.value.trim()) return
  ui.notifySuccess(t('home.newsletterSuccess'))
  email.value = ''
}
</script>
