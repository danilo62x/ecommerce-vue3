<template>
  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb :items="[{ label: t('breadcrumb.home'), to: '/' }, { label: t('common.about') }]" />

    <div class="mt-8 text-center">
      <h1 class="text-3xl font-bold text-heading sm:text-title-md">{{ t('about.title') }}</h1>
      <p class="mx-auto mt-3 max-w-xl text-base text-muted">{{ t('about.subtitle') }}</p>
    </div>

    <div class="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
      <div v-for="s in STATS" :key="s.key" class="surface-card rounded-2xl border p-6 text-center">
        <p class="text-2xl font-bold text-brand-600 sm:text-3xl">{{ s.value }}</p>
        <p class="mt-1 text-sm text-muted">{{ t(s.key) }}</p>
      </div>
    </div>

    <div class="mt-12 grid gap-8 md:grid-cols-2">
      <div class="surface-card rounded-2xl border p-7">
        <h2 class="text-xl font-bold text-heading">{{ t('about.storyTitle') }}</h2>
        <p class="mt-3 text-sm leading-relaxed text-body">{{ t('about.story') }}</p>
      </div>
      <div class="surface-card rounded-2xl border p-7">
        <h2 class="text-xl font-bold text-heading">{{ t('about.missionTitle') }}</h2>
        <p class="mt-3 text-sm leading-relaxed text-body">{{ t('about.mission') }}</p>
      </div>
    </div>

    <div class="mt-12">
      <h2 class="mb-6 text-center text-2xl font-bold text-heading">{{ t('about.valuesTitle') }}</h2>
      <div class="grid gap-4 sm:grid-cols-3">
        <div v-for="v in VALUES" :key="v.icon" class="surface-card rounded-2xl border p-6 text-center">
          <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
            <IconBase :name="v.icon" :size="26" />
          </span>
          <h3 class="mt-4 font-semibold text-heading">{{ t(v.title) }}</h3>
          <p class="mt-1 text-sm text-muted">{{ t(v.desc) }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()

const STATS = [
  { key: 'about.stats.customers', value: '50k+' },
  { key: 'about.stats.products', value: '12k+' },
  { key: 'about.stats.countries', value: '18' },
  { key: 'about.stats.rating', value: '4.8★' },
]

const VALUES = [
  { icon: 'shield-check', title: 'about.values.quality', desc: 'about.values.qualityDesc' },
  { icon: 'users', title: 'about.values.trust', desc: 'about.values.trustDesc' },
  { icon: 'truck', title: 'about.values.speed', desc: 'about.values.speedDesc' },
]
</script>
