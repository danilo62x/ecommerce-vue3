<template>
  <div class="space-y-5">
    <div class="flex items-center justify-between">
      <h2 class="text-lg font-semibold text-heading">{{ t('account.addressBook') }}</h2>
      <button
        v-if="!showForm"
        type="button"
        class="flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white transition hover:bg-brand-600"
        @click="startAdd"
      >
        <IconBase name="plus" :size="16" />
        {{ t('account.addAddress') }}
      </button>
    </div>

    <div v-if="showForm" class="surface-card rounded-2xl border p-6">
      <h3 class="mb-4 font-semibold text-heading">
        {{ editing ? t('account.editAddress') : t('account.addAddress') }}
      </h3>
      <form class="space-y-4" @submit.prevent="onSubmit">
        <div class="grid gap-4 sm:grid-cols-2">
          <FormField name="label" :label="t('account.addresses')" placeholder="Casa / Trabalho" />
          <FormField name="recipient" :label="t('checkout.identification.name')" />
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          <FormField name="zip" :label="t('checkout.shippingStep.zip')" />
          <div class="sm:col-span-2">
            <FormField name="street" :label="t('checkout.shippingStep.street')" />
          </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          <FormField name="number" :label="t('checkout.shippingStep.number')" />
          <div class="sm:col-span-2">
            <FormField name="complement" :label="t('checkout.shippingStep.complement')" />
          </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          <FormField name="district" :label="t('checkout.shippingStep.district')" />
          <FormField name="city" :label="t('checkout.shippingStep.city')" />
          <FormField name="state" :label="t('checkout.shippingStep.state')" />
        </div>
        <div class="flex gap-3 pt-2">
          <button type="submit" class="h-11 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white hover:bg-brand-600">
            {{ t('common.save') }}
          </button>
          <button
            type="button"
            class="h-11 rounded-lg border border-themed px-6 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="cancel"
          >
            {{ t('common.cancel') }}
          </button>
        </div>
      </form>
    </div>

    <div v-if="addresses.length === 0 && !showForm" class="surface-card rounded-2xl border">
      <EmptyState icon="map-pin" :title="t('account.noAddresses')" :description="t('account.noAddressesDesc')" />
    </div>
    <div v-else-if="addresses.length > 0" class="grid gap-4 sm:grid-cols-2">
      <div v-for="a in addresses" :key="a.id" class="surface-card rounded-2xl border p-5">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-2">
            <span class="font-medium text-heading">{{ a.label }}</span>
            <span
              v-if="a.isDefault"
              class="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15"
            >
              {{ t('account.defaultAddress') }}
            </span>
          </div>
          <div class="flex gap-1">
            <button type="button" class="text-gray-400 hover:text-brand-600" :aria-label="t('common.edit')" @click="startEdit(a)">
              <IconBase name="edit" :size="16" />
            </button>
            <button
              type="button"
              class="text-gray-400 hover:text-error-500"
              :aria-label="t('common.delete')"
              @click="removeAddr(a.id)"
            >
              <IconBase name="trash" :size="16" />
            </button>
          </div>
        </div>
        <p class="mt-2 text-sm text-body">{{ a.recipient }}</p>
        <p class="text-sm text-muted">
          {{ a.street }}, {{ a.number }}{{ a.complement ? ` — ${a.complement}` : '' }}
        </p>
        <p class="text-sm text-muted">{{ a.district }}, {{ a.city }}/{{ a.state }} · {{ a.zip }}</p>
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
import { useAuthStore, type Address } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

type FormValues = Omit<Address, 'id' | 'isDefault'>

const { t } = useI18n()
const auth = useAuthStore()
const ui = useUiStore()

const editing = ref<Address | null>(null)
const showForm = ref(false)

const emptyValues: FormValues = {
  label: '', recipient: '', street: '', number: '', complement: '', district: '', city: '', state: '', zip: '',
}

const validationSchema = computed(() => {
  const r = t('checkout.validation.required')
  return toTypedSchema(
    Yup.object({
      label: Yup.string().required(r),
      recipient: Yup.string().required(r),
      street: Yup.string().required(r),
      number: Yup.string().required(r),
      district: Yup.string().required(r),
      city: Yup.string().required(r),
      state: Yup.string().required(r),
      zip: Yup.string().required(r),
    })
  )
})

const { handleSubmit, resetForm } = useForm<FormValues>({
  validationSchema,
  initialValues: { ...emptyValues },
})

const addresses = computed(() => auth.user?.addresses ?? [])

function startAdd() {
  editing.value = null
  resetForm({ values: { ...emptyValues } })
  showForm.value = true
}

function startEdit(a: Address) {
  editing.value = a
  resetForm({
    values: {
      label: a.label,
      recipient: a.recipient,
      street: a.street,
      number: a.number,
      complement: a.complement ?? '',
      district: a.district,
      city: a.city,
      state: a.state,
      zip: a.zip,
    },
  })
  showForm.value = true
}

function cancel() {
  showForm.value = false
  editing.value = null
}

const onSubmit = handleSubmit((values) => {
  if (editing.value) {
    auth.updateAddress(editing.value.id, values)
  } else {
    auth.addAddress(values)
  }
  ui.notify(t('account.addressSaved'), 'success')
  showForm.value = false
  editing.value = null
})

function removeAddr(id: number) {
  auth.removeAddress(id)
  ui.notify(t('account.addressRemoved'), 'info')
}
</script>
