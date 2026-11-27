<template>
  <div class="grid gap-8 lg:grid-cols-[260px_1fr]">
    <!-- Sidebar (desktop) -->
    <aside class="hidden lg:block">
      <div class="surface-card sticky top-32 rounded-2xl border p-5">
        <FilterSidebar :filters="filters" :lock-category="!!fixedCategory" @change="handleFilterChange" />
      </div>
    </aside>

    <div>
      <!-- Toolbar -->
      <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-muted">
          {{ t('catalog.showingResults', { shown: pageItems.length, total: filtered.length }) }}
        </p>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="flex h-10 items-center gap-2 rounded-lg border border-themed px-3.5 text-sm font-medium text-body lg:hidden"
            @click="mobileFilters = true"
          >
            <IconBase name="sliders" :size="16" />
            {{ t('catalog.filters') }}
          </button>
          <div class="hidden items-center rounded-lg border border-themed sm:flex">
            <button
              type="button"
              :aria-label="t('catalog.gridView')"
              :class="`flex h-10 w-10 items-center justify-center rounded-l-lg ${view === 'grid' ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15' : 'text-muted'}`"
              @click="view = 'grid'"
            >
              <IconBase name="grid" :size="18" />
            </button>
            <button
              type="button"
              :aria-label="t('catalog.listView')"
              :class="`flex h-10 w-10 items-center justify-center rounded-r-lg ${view === 'list' ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15' : 'text-muted'}`"
              @click="view = 'list'"
            >
              <IconBase name="list" :size="18" />
            </button>
          </div>
          <SortDropdown :value="sort" @change="onSortChange" />
        </div>
      </div>

      <!-- Grid / list -->
      <EmptyState
        v-if="pageItems.length === 0"
        icon="search"
        :title="t('catalog.noResults')"
        :description="t('catalog.noResultsDesc')"
      />
      <div v-else-if="view === 'grid'" class="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <ProductCard v-for="p in pageItems" :key="p.id" :product="p" />
      </div>
      <div v-else class="space-y-4">
        <ProductCard v-for="p in pageItems" :key="p.id" :product="p" layout="list" />
      </div>

      <div v-if="totalPages > 1" class="mt-10">
        <Pagination :page="current" :total-pages="totalPages" @change="(p) => (page = p)" />
      </div>
    </div>

    <!-- Mobile filter drawer -->
    <div v-if="mobileFilters" class="fixed inset-0 z-[60] lg:hidden">
      <div class="absolute inset-0 bg-gray-900/40" @click="mobileFilters = false" />
      <div class="surface-card absolute left-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto border-r p-5 shadow-theme-xl">
        <div class="mb-4 flex items-center justify-between">
          <h2 class="font-semibold text-heading">{{ t('catalog.filters') }}</h2>
          <button type="button" class="text-muted hover:text-heading" @click="mobileFilters = false">
            <IconBase name="x" :size="20" />
          </button>
        </div>
        <FilterSidebar :filters="filters" :lock-category="!!fixedCategory" @change="handleFilterChange" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { products as allProducts } from '@/data/products'
import { filterProducts, sortProducts, paginate } from '@/data/query'
import type { SortKey } from '@/data/types'
import ProductCard from '@/components/product/ProductCard.vue'
import FilterSidebar from './FilterSidebar.vue'
import SortDropdown from './SortDropdown.vue'
import Pagination from '@/components/ui/Pagination.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import IconBase from '@/components/ui/IconBase.vue'
import { defaultFilters, type CatalogFilterState } from './filters'

const props = withDefaults(
  defineProps<{
    fixedCategory?: string
    query?: string
    initialSort?: SortKey
  }>(),
  { initialSort: 'relevance' }
)

const PER_PAGE = 9

const { t } = useI18n()
const filters = ref<CatalogFilterState>({ ...defaultFilters, category: props.fixedCategory ?? '' })
const sort = ref<SortKey>(props.initialSort)
const page = ref(1)
const view = ref<'grid' | 'list'>('grid')
const mobileFilters = ref(false)

const filtered = computed(() => {
  const list = filterProducts(allProducts, {
    query: props.query,
    category: props.fixedCategory ?? (filters.value.category || undefined),
    brands: filters.value.brands,
    maxPrice: filters.value.maxPrice,
    minRating: filters.value.minRating || undefined,
  })
  return sortProducts(list, sort.value)
})

const totalPages = computed(() => Math.ceil(filtered.value.length / PER_PAGE))
const current = computed(() => Math.min(page.value, Math.max(1, totalPages.value)))
const pageItems = computed(() => paginate(filtered.value, current.value, PER_PAGE))

function handleFilterChange(next: CatalogFilterState) {
  filters.value = next
  page.value = 1
}

function onSortChange(s: SortKey) {
  sort.value = s
  page.value = 1
}
</script>
