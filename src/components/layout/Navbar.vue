<template>
  <header class="surface-header sticky top-0 z-40 border-b border-themed">
    <!-- top utility bar -->
    <div class="border-b border-themed bg-brand-500 text-white">
      <div class="mx-auto flex h-9 max-w-7xl items-center justify-center px-4 text-xs font-medium sm:px-6 lg:px-8">
        <IconBase name="truck" :size="14" class="mr-1.5" />
        {{ t('home.benefits.shippingDesc') }}
      </div>
    </div>

    <div class="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
      <button
        type="button"
        class="flex h-10 w-10 items-center justify-center rounded-lg text-body lg:hidden"
        aria-label="Menu"
        @click="mobileOpen = !mobileOpen"
      >
        <IconBase :name="mobileOpen ? 'x' : 'menu'" :size="22" />
      </button>

      <RouterLink to="/" class="flex items-center gap-2.5">
        <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-lg font-bold text-white shadow-theme-md">
          L
        </span>
        <span class="hidden text-lg font-bold text-heading sm:block">{{ t('brand') }}</span>
      </RouterLink>

      <!-- search -->
      <form class="hidden flex-1 lg:block" @submit.prevent="submitSearch">
        <div class="relative mx-auto max-w-xl">
          <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
            <IconBase name="search" :size="18" />
          </span>
          <input
            v-model="query"
            type="search"
            :placeholder="t('common.searchPlaceholder')"
            class="h-11 w-full rounded-full border border-themed bg-gray-50 pl-11 pr-4 text-sm text-body placeholder:text-muted outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
          />
        </div>
      </form>

      <div class="ml-auto flex items-center gap-1 sm:gap-2">
        <button
          type="button"
          :aria-label="t('common.theme')"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-themed text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
          @click="ui.toggleDarkMode()"
        >
          <IconBase :name="ui.darkMode ? 'sun' : 'moon'" :size="18" />
        </button>

        <LanguageSwitcher />

        <RouterLink
          to="/conta/favoritos"
          :aria-label="t('common.wishlist')"
          class="relative hidden h-10 w-10 items-center justify-center rounded-full border border-themed text-body transition hover:bg-gray-50 dark:hover:bg-gray-800 sm:flex"
        >
          <IconBase name="heart" :size="18" />
          <span
            v-if="wishlist.count > 0"
            class="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-error-500 px-1 text-[10px] font-bold text-white"
          >
            {{ wishlist.count }}
          </span>
        </RouterLink>

        <RouterLink
          :to="auth.isAuthenticated ? '/conta' : '/login'"
          :aria-label="t('common.account')"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-themed text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <IconBase name="user" :size="18" />
        </RouterLink>

        <button
          type="button"
          :aria-label="t('common.cart')"
          class="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-white transition hover:bg-brand-600"
          @click="ui.openCartDrawer()"
        >
          <IconBase name="cart" :size="18" />
          <span
            v-if="cart.count > 0"
            class="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-error-500 px-1 text-[10px] font-bold text-white"
          >
            {{ cart.count }}
          </span>
        </button>
      </div>
    </div>

    <!-- category nav (desktop) -->
    <div class="border-t border-themed">
      <div class="mx-auto flex h-12 max-w-7xl items-center gap-1 px-4 sm:px-6 lg:px-8">
        <div class="relative" ref="catRef">
          <button
            type="button"
            class="flex h-9 items-center gap-2 rounded-lg bg-brand-50 px-3 text-sm font-medium text-brand-700 transition hover:bg-brand-100 dark:bg-brand-500/15 dark:text-brand-400"
            @click="catOpen = !catOpen"
          >
            <IconBase name="menu" :size="16" />
            {{ t('nav.allCategories') }}
            <IconBase name="chevron-down" :size="14" />
          </button>
          <div v-if="catOpen" class="surface-card absolute left-0 z-30 mt-2 w-64 rounded-xl border p-2 shadow-theme-lg">
            <RouterLink
              v-for="c in categories"
              :key="c.slug"
              :to="`/categoria/${c.slug}`"
              class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-body transition hover:bg-gray-50 hover:text-brand-600 dark:hover:bg-gray-800"
              @click="catOpen = false"
            >
              <IconBase :name="c.icon" :size="18" class="text-brand-500" />
              {{ t(`categories.${c.slug}.name`) }}
            </RouterLink>
          </div>
        </div>

        <nav class="hidden items-center gap-1 lg:flex">
          <RouterLink
            to="/produtos"
            class="rounded-lg px-3 py-2 text-sm font-medium text-body transition hover:text-heading"
            active-class="text-brand-600"
          >
            {{ t('common.products') }}
          </RouterLink>
          <RouterLink
            v-for="c in categories.slice(0, 4)"
            :key="c.slug"
            :to="`/categoria/${c.slug}`"
            class="rounded-lg px-3 py-2 text-sm font-medium text-body transition hover:text-heading"
          >
            {{ t(`categories.${c.slug}.name`) }}
          </RouterLink>
          <RouterLink to="/sobre" class="rounded-lg px-3 py-2 text-sm font-medium text-body transition hover:text-heading">
            {{ t('common.about') }}
          </RouterLink>
          <RouterLink to="/contato" class="rounded-lg px-3 py-2 text-sm font-medium text-body transition hover:text-heading">
            {{ t('common.contact') }}
          </RouterLink>
        </nav>
      </div>
    </div>

    <!-- mobile menu -->
    <div v-if="mobileOpen" class="surface-card border-t border-themed lg:hidden">
      <div class="space-y-4 px-4 py-4 sm:px-6">
        <form @submit.prevent="submitSearch">
          <div class="relative">
            <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="18" />
            </span>
            <input
              v-model="query"
              type="search"
              :placeholder="t('common.searchPlaceholder')"
              class="h-11 w-full rounded-full border border-themed bg-gray-50 pl-11 pr-4 text-sm text-body outline-none dark:bg-gray-900"
            />
          </div>
        </form>
        <nav class="flex flex-col gap-1">
          <RouterLink
            to="/produtos"
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="mobileOpen = false"
          >
            {{ t('common.products') }}
          </RouterLink>
          <RouterLink
            v-for="c in categories"
            :key="c.slug"
            :to="`/categoria/${c.slug}`"
            class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="mobileOpen = false"
          >
            <IconBase :name="c.icon" :size="18" class="text-brand-500" />
            {{ t(`categories.${c.slug}.name`) }}
          </RouterLink>
          <RouterLink
            to="/sobre"
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="mobileOpen = false"
          >
            {{ t('common.about') }}
          </RouterLink>
          <RouterLink
            to="/contato"
            class="rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="mobileOpen = false"
          >
            {{ t('common.contact') }}
          </RouterLink>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { categories } from '@/data/categories'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase.vue'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher.vue'

const { t } = useI18n()
const router = useRouter()
const query = ref('')
const mobileOpen = ref(false)
const catOpen = ref(false)
const catRef = ref<HTMLElement | null>(null)

const cart = useCartStore()
const wishlist = useWishlistStore()
const auth = useAuthStore()
const ui = useUiStore()

function submitSearch() {
  const q = query.value.trim()
  if (q) router.push(`/busca?q=${encodeURIComponent(q)}`)
  mobileOpen.value = false
}

function onClick(e: MouseEvent) {
  if (catRef.value && !catRef.value.contains(e.target as Node)) catOpen.value = false
}

onMounted(() => document.addEventListener('click', onClick))
onUnmounted(() => document.removeEventListener('click', onClick))
</script>
