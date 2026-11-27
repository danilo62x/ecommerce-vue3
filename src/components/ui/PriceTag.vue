<template>
  <div class="flex flex-wrap items-baseline gap-2">
    <span :class="`font-bold text-heading ${SIZES[size]}`">{{ formatPrice(price, lang) }}</span>
    <span v-if="priceOld && priceOld > price" class="text-sm text-muted line-through">
      {{ formatPrice(priceOld, lang) }}
    </span>
    <span
      v-if="showBadge && pct > 0"
      class="rounded-full bg-error-50 px-2 py-0.5 text-xs font-semibold text-error-600 dark:bg-error-500/15 dark:text-error-500"
    >
      -{{ pct }}%
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatPrice, discountPercent } from '@/lib/format'

const props = withDefaults(
  defineProps<{
    price: number
    priceOld?: number
    size?: 'sm' | 'md' | 'lg'
    showBadge?: boolean
  }>(),
  {
    size: 'md',
    showBadge: false,
  }
)

const { locale } = useI18n()
const lang = computed(() => locale.value)

const SIZES = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-2xl',
}

const pct = computed(() => discountPercent(props.price, props.priceOld))
</script>
