<template>
  <nav aria-label="Breadcrumb">
    <ol class="flex flex-wrap items-center gap-1.5 text-sm">
      <li v-for="(item, i) in items" :key="`${item.label}-${i}`" class="flex items-center gap-1.5">
        <RouterLink
          v-if="item.to && i !== items.length - 1"
          :to="item.to"
          class="text-muted transition hover:text-brand-600 dark:hover:text-brand-400"
        >
          {{ item.label }}
        </RouterLink>
        <span
          v-else
          :aria-current="i === items.length - 1 ? 'page' : undefined"
          :class="i === items.length - 1 ? 'font-medium text-heading' : 'text-muted'"
        >
          {{ item.label }}
        </span>
        <IconBase v-if="i !== items.length - 1" name="chevron-right" :size="14" class="text-gray-400" />
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import IconBase from './IconBase.vue'

export interface Crumb {
  label: string
  to?: string
}

defineProps<{ items: Crumb[] }>()
</script>
