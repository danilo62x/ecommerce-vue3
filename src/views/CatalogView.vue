<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb :items="[{ label: t('breadcrumb.home'), to: '/' }, { label: t('catalog.title') }]" />
    <h1 class="mb-8 mt-4 text-2xl font-bold text-heading sm:text-3xl">{{ t('catalog.title') }}</h1>
    <CatalogView :initial-sort="sort" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import type { SortKey } from '@/data/types'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import CatalogView from '@/components/catalog/CatalogView.vue'

const { t } = useI18n()
const route = useRoute()
const sort = computed<SortKey>(() => (route.query.sort as SortKey) || 'relevance')
</script>
