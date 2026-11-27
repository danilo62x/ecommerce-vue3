<template>
  <div class="space-y-7">
    <div class="flex items-center justify-between">
      <h2 class="font-semibold text-heading">{{ t('catalog.filters') }}</h2>
      <button
        type="button"
        class="text-sm font-medium text-brand-600 hover:text-brand-700"
        @click="emit('change', { ...defaultFilters, category: lockCategory ? filters.category : '' })"
      >
        {{ t('catalog.clearFilters') }}
      </button>
    </div>

    <div v-if="!lockCategory">
      <h3 class="mb-3 text-sm font-semibold text-heading">{{ t('catalog.category') }}</h3>
      <div class="space-y-1">
        <button
          type="button"
          :class="`block w-full rounded-lg px-3 py-1.5 text-left text-sm transition ${
            filters.category === ''
              ? 'bg-brand-50 font-medium text-brand-600 dark:bg-brand-500/15'
              : 'text-body hover:bg-gray-50 dark:hover:bg-gray-800'
          }`"
          @click="emit('change', { ...filters, category: '' })"
        >
          {{ t('catalog.allCategories') }}
        </button>
        <button
          v-for="c in categories"
          :key="c.slug"
          type="button"
          :class="`block w-full rounded-lg px-3 py-1.5 text-left text-sm transition ${
            filters.category === c.slug
              ? 'bg-brand-50 font-medium text-brand-600 dark:bg-brand-500/15'
              : 'text-body hover:bg-gray-50 dark:hover:bg-gray-800'
          }`"
          @click="emit('change', { ...filters, category: c.slug })"
        >
          {{ t(`categories.${c.slug}.name`) }}
        </button>
      </div>
    </div>

    <div>
      <h3 class="mb-3 text-sm font-semibold text-heading">{{ t('catalog.price') }}</h3>
      <input
        type="range"
        :min="priceBounds.min"
        :max="priceBounds.max"
        :step="10"
        :value="filters.maxPrice"
        class="w-full"
        @input="emit('change', { ...filters, maxPrice: Number(($event.target as HTMLInputElement).value) })"
      />
      <div class="mt-2 flex justify-between text-sm text-muted">
        <span>{{ fmt(priceBounds.min) }}</span>
        <span class="font-medium text-heading">{{ fmt(filters.maxPrice) }}</span>
      </div>
    </div>

    <div>
      <h3 class="mb-3 text-sm font-semibold text-heading">{{ t('catalog.brand') }}</h3>
      <div class="max-h-56 space-y-2 overflow-y-auto pr-1">
        <label v-for="b in brands" :key="b" class="flex cursor-pointer items-center gap-2.5 text-sm text-body">
          <input
            type="checkbox"
            :checked="filters.brands.includes(b)"
            class="h-4 w-4 rounded border-themed accent-brand-500"
            @change="toggleBrand(b)"
          />
          {{ b }}
        </label>
      </div>
    </div>

    <div>
      <h3 class="mb-3 text-sm font-semibold text-heading">{{ t('catalog.rating') }}</h3>
      <div class="space-y-1">
        <button
          v-for="r in [4, 3, 2]"
          :key="r"
          type="button"
          :class="`flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-sm transition ${
            filters.minRating === r ? 'bg-brand-50 dark:bg-brand-500/15' : 'hover:bg-gray-50 dark:hover:bg-gray-800'
          }`"
          @click="emit('change', { ...filters, minRating: filters.minRating === r ? 0 : r })"
        >
          <RatingStars :rating="r" :size="14" />
          <span class="text-muted">{{ t('catalog.ratingUp', { count: r }) }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { categories } from '@/data/categories'
import { brands, priceBounds } from '@/data/products'
import RatingStars from '@/components/ui/RatingStars.vue'
import { defaultFilters, type CatalogFilterState } from './filters'

const props = withDefaults(
  defineProps<{
    filters: CatalogFilterState
    lockCategory?: boolean
  }>(),
  { lockCategory: false }
)

const emit = defineEmits<{ change: [next: CatalogFilterState] }>()

const { t, locale } = useI18n()

function toggleBrand(brand: string) {
  const next = props.filters.brands.includes(brand)
    ? props.filters.brands.filter((b) => b !== brand)
    : [...props.filters.brands, brand]
  emit('change', { ...props.filters, brands: next })
}

function fmt(v: number) {
  const lang = locale.value
  return new Intl.NumberFormat(lang === 'pt-BR' ? 'pt-BR' : lang, {
    style: 'currency',
    currency: lang === 'en' ? 'USD' : lang === 'es' ? 'EUR' : 'BRL',
    maximumFractionDigits: 0,
  }).format(v)
}
</script>
