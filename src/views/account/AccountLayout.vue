<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb :items="[{ label: t('breadcrumb.home'), to: '/' }, { label: t('account.title') }]" />
    <h1 class="mb-8 mt-4 text-2xl font-bold text-heading sm:text-3xl">{{ t('account.title') }}</h1>

    <div class="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside>
        <div class="surface-card rounded-2xl border p-5">
          <div class="flex items-center gap-3 border-b border-themed pb-4">
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-lg font-semibold text-white">
              {{ auth.user?.name?.charAt(0).toUpperCase() ?? 'U' }}
            </span>
            <div class="min-w-0">
              <p class="truncate font-medium text-heading">{{ auth.user?.name }}</p>
              <p class="truncate text-xs text-muted">{{ auth.user?.email }}</p>
            </div>
          </div>
          <nav class="mt-4 space-y-1">
            <RouterLink
              v-for="l in LINKS"
              :key="l.to"
              :to="l.to"
              :class="linkClass(l)"
            >
              <IconBase :name="l.icon" :size="18" />
              {{ t(l.key) }}
            </RouterLink>
            <button
              type="button"
              class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-error-600 transition hover:bg-error-50 dark:hover:bg-error-500/10"
              @click="handleLogout"
            >
              <IconBase name="logout" :size="18" />
              {{ t('common.logout') }}
            </button>
          </nav>
        </div>
      </aside>

      <div>
        <RouterView />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import IconBase from '@/components/ui/IconBase.vue'

const LINKS = [
  { to: '/conta', icon: 'grid', key: 'account.overview', end: true },
  { to: '/conta/pedidos', icon: 'package', key: 'account.orders', end: false },
  { to: '/conta/enderecos', icon: 'map-pin', key: 'account.addresses', end: false },
  { to: '/conta/favoritos', icon: 'heart', key: 'account.wishlist', end: false },
]

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const ui = useUiStore()

function isActive(l: (typeof LINKS)[number]) {
  return l.end ? route.path === l.to : route.path.startsWith(l.to)
}

function linkClass(l: (typeof LINKS)[number]) {
  return `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
    isActive(l)
      ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15'
      : 'text-body hover:bg-gray-50 dark:hover:bg-gray-800'
  }`
}

function handleLogout() {
  auth.logout()
  ui.notify(t('account.logoutSuccess'), 'info')
  router.push('/')
}
</script>
