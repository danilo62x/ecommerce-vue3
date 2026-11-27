<template>
  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb :items="[{ label: t('breadcrumb.home'), to: '/' }, { label: t('common.contact') }]" />

    <div class="mt-8 text-center">
      <h1 class="text-3xl font-bold text-heading">{{ t('contact.title') }}</h1>
      <p class="mx-auto mt-2 max-w-md text-sm text-muted">{{ t('contact.subtitle') }}</p>
    </div>

    <div class="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
      <div class="surface-card rounded-2xl border p-6 sm:p-8">
        <form class="space-y-4" @submit.prevent="onSubmit">
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="name" :label="t('contact.name')" />
            <FormField name="email" type="email" :label="t('contact.email')" />
          </div>
          <FormField name="subject" :label="t('contact.subject')" />
          <FormField name="message" as="textarea" :label="t('contact.message')" :rows="5" />
          <button
            type="submit"
            :disabled="submitting"
            class="flex h-11 items-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600 disabled:opacity-60"
          >
            <IconBase name="mail" :size="16" />
            {{ submitting ? t('contact.sending') : t('contact.send') }}
          </button>
        </form>
      </div>

      <div class="space-y-4">
        <div class="surface-card rounded-2xl border p-6">
          <h2 class="font-semibold text-heading">{{ t('contact.infoTitle') }}</h2>
          <div class="mt-4 space-y-4">
            <div v-for="item in info" :key="item.label" class="flex items-start gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15">
                <IconBase :name="item.icon" :size="18" />
              </span>
              <div>
                <p class="text-xs text-muted">{{ item.label }}</p>
                <p class="text-sm font-medium text-heading">{{ item.value }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as Yup from 'yup'
import { useUiStore } from '@/stores/ui'
import Breadcrumb from '@/components/ui/Breadcrumb.vue'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'

const { t } = useI18n()
const ui = useUiStore()
const submitting = ref(false)

const validationSchema = computed(() => {
  const r = t('checkout.validation.required')
  return toTypedSchema(
    Yup.object({
      name: Yup.string().required(r),
      email: Yup.string().email(t('checkout.validation.email')).required(r),
      subject: Yup.string().required(r),
      message: Yup.string().required(r).min(10, t('checkout.validation.min')),
    })
  )
})

const { handleSubmit, resetForm } = useForm({
  validationSchema,
  initialValues: { name: '', email: '', subject: '', message: '' },
})

const info = computed(() => [
  { icon: 'mail', label: t('contact.email'), value: 'contato@loja.com' },
  { icon: 'phone', label: t('contact.phone'), value: '+55 11 4000-0000' },
  { icon: 'map-pin', label: t('contact.address'), value: t('contact.addressValue') },
  { icon: 'clock', label: t('contact.hours'), value: t('contact.hoursValue') },
])

const onSubmit = handleSubmit(() => {
  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    ui.notifySuccess(t('contact.success'))
    resetForm()
  }, 600)
})
</script>
