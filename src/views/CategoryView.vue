<template>
  <NotFoundView v-if="!category" />
  <div v-else class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('breadcrumb.home'), to: '/' },
        { label: t('common.products'), to: '/produtos' },
        { label: name },
      ]"
    />
    <div class="mb-8 mt-4">
      <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ name }}</h1>
      <p class="mt-1 text-sm text-muted">{{ t(`categories.${slug}.desc`) }}</p>
    </div>
    <CatalogView :key="slug" :fixed-category="slug" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { findCategory } from '@/data/categories'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import CatalogView from '@/components/catalog/CatalogView.vue'
import NotFoundView from './NotFoundView.vue'

const { t } = useI18n()
const route = useRoute()
const slug = computed(() => (route.params.slug as string) ?? '')
const category = computed(() => findCategory(slug.value))
const name = computed(() => t(`categories.${slug.value}.name`))
</script>
