<template>
  <div class="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-brand-100 px-4 py-10 dark:from-gray-900 dark:via-gray-dark dark:to-gray-900">
    <div class="w-full max-w-md">
      <div class="mb-6 flex flex-col items-center">
        <RouterLink to="/" class="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-theme-md">
          <span class="text-2xl font-bold">L</span>
        </RouterLink>
        <h1 class="mt-5 text-title-sm font-bold text-heading">{{ t('auth.registerTitle') }}</h1>
        <p class="mt-2 text-sm text-muted">{{ t('auth.registerSubtitle') }}</p>
      </div>

      <div class="surface-card rounded-2xl border p-6 shadow-theme-md md:p-8">
        <form class="space-y-4" @submit.prevent="handleSubmit">
          <div>
            <label class="mb-2 block text-sm font-medium text-heading">{{ t('auth.name') }}</label>
            <div class="relative">
              <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="user" :size="18" />
              </span>
              <input v-model="name" type="text" required :class="inputCls" />
            </div>
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-heading">{{ t('auth.email') }}</label>
            <div class="relative">
              <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="mail" :size="18" />
              </span>
              <input v-model="email" type="email" required :class="inputCls" />
            </div>
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-heading">{{ t('auth.password') }}</label>
            <div class="relative">
              <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="lock" :size="18" />
              </span>
              <input v-model="password" type="password" required :class="inputCls" />
            </div>
          </div>
          <div>
            <label class="mb-2 block text-sm font-medium text-heading">{{ t('auth.confirmPassword') }}</label>
            <div class="relative">
              <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="lock" :size="18" />
              </span>
              <input v-model="confirm" type="password" required :class="inputCls" />
            </div>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="flex h-11 w-full items-center justify-center rounded-lg bg-brand-500 text-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 focus-ring disabled:opacity-60"
          >
            <span v-if="loading" class="flex items-center gap-2">
              <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              {{ t('auth.registering') }}
            </span>
            <template v-else>{{ t('auth.registerCta') }}</template>
          </button>

          <p
            v-if="error"
            class="rounded-lg bg-error-50 px-4 py-2 text-center text-sm text-error-600 dark:bg-error-500/15 dark:text-error-500"
          >
            {{ error }}
          </p>
        </form>
      </div>

      <p class="mt-6 text-center text-sm text-muted">
        {{ t('auth.hasAccount') }}
        <RouterLink to="/login" class="font-medium text-brand-500 hover:text-brand-600">
          {{ t('auth.loginCta') }}
        </RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
const auth = useAuthStore()
const ui = useUiStore()
const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const confirm = ref('')
const loading = ref(false)
const error = ref('')

const inputCls =
  'h-11 w-full rounded-lg border border-themed bg-gray-50 pl-10 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900'

async function handleSubmit() {
  error.value = ''
  if (password.value !== confirm.value) {
    error.value = t('auth.passwordMismatch')
    return
  }
  loading.value = true
  const ok = await auth.register(name.value, email.value, password.value)
  loading.value = false
  if (!ok) {
    error.value = t('auth.loginError')
    return
  }
  ui.notifySuccess(t('auth.registerSuccess'))
  router.push('/conta')
}
</script>
