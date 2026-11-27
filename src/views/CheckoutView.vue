<template>
  <div class="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8" v-if="cart.items.length === 0">
    <EmptyState icon="cart" :title="t('cart.empty')" :description="t('cart.emptyDesc')">
      <template #action>
        <RouterLink to="/produtos" class="rounded-lg bg-brand-500 px-6 py-3 text-sm font-medium text-white hover:bg-brand-600">
          {{ t('cart.continueShopping') }}
        </RouterLink>
      </template>
    </EmptyState>
  </div>

  <div v-else class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
    <h1 class="text-2xl font-bold text-heading sm:text-3xl">{{ t('checkout.title') }}</h1>

    <!-- Stepper -->
    <div class="mt-6 flex items-center">
      <div v-for="(s, i) in STEPS" :key="s" class="flex flex-1 items-center last:flex-none">
        <div class="flex items-center gap-2">
          <span
            :class="`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition ${
              i < stepIndex
                ? 'bg-success-500 text-white'
                : i === stepIndex
                  ? 'bg-brand-500 text-white'
                  : 'border border-themed text-muted'
            }`"
          >
            <IconBase v-if="i < stepIndex" name="check" :size="16" />
            <template v-else>{{ i + 1 }}</template>
          </span>
          <span :class="`hidden text-sm font-medium sm:block ${i === stepIndex ? 'text-heading' : 'text-muted'}`">
            {{ t(`checkout.steps.${s}`) }}
          </span>
        </div>
        <span
          v-if="i < STEPS.length - 1"
          :class="`mx-3 h-px flex-1 ${i < stepIndex ? 'bg-success-500' : 'bg-gray-200 dark:bg-gray-700'}`"
        />
      </div>
    </div>

    <form class="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]" @submit.prevent="onSubmit">
      <div class="surface-card rounded-2xl border p-6">
        <div v-if="step === 'identification'" class="space-y-4">
          <h2 class="text-lg font-semibold text-heading">{{ t('checkout.identification.title') }}</h2>
          <FormField name="name" :label="t('checkout.identification.name')" />
          <div class="grid gap-4 sm:grid-cols-2">
            <FormField name="email" type="email" :label="t('checkout.identification.email')" />
            <FormField name="phone" :label="t('checkout.identification.phone')" />
          </div>
          <FormField name="cpf" :label="t('checkout.identification.cpf')" />
        </div>

        <div v-else-if="step === 'shipping'" class="space-y-4">
          <h2 class="text-lg font-semibold text-heading">{{ t('checkout.shippingStep.title') }}</h2>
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
          <div>
            <p class="mb-2 text-sm font-medium text-heading">{{ t('checkout.shippingStep.method') }}</p>
            <div class="space-y-2">
              <label
                v-for="m in (['standard', 'express'] as const)"
                :key="m"
                :class="`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition ${
                  shippingMethod === m ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10' : 'border-themed'
                }`"
              >
                <input
                  type="radio"
                  name="shippingMethod"
                  :checked="shippingMethod === m"
                  class="h-4 w-4 accent-brand-500"
                  @change="shippingMethod = m"
                />
                <span class="text-body">{{ t(`checkout.shippingStep.${m}`) }}</span>
              </label>
            </div>
          </div>
        </div>

        <div v-else-if="step === 'payment'" class="space-y-4">
          <h2 class="text-lg font-semibold text-heading">{{ t('checkout.payment.title') }}</h2>
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="m in (['card', 'pix', 'boleto'] as PaymentMethod[])"
              :key="m"
              type="button"
              :class="`flex flex-col items-center gap-2 rounded-lg border px-3 py-4 text-sm font-medium transition ${
                payment === m
                  ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/10'
                  : 'border-themed text-body'
              }`"
              @click="payment = m"
            >
              <IconBase :name="m === 'card' ? 'credit-card' : m === 'pix' ? 'zap' : 'list'" :size="22" />
              {{ t(`checkout.payment.${m}`) }}
            </button>
          </div>

          <div v-if="payment === 'card'" class="space-y-4 pt-2">
            <FormField name="cardNumber" :label="t('checkout.payment.cardNumber')" placeholder="0000 0000 0000 0000" />
            <FormField name="cardName" :label="t('checkout.payment.cardName')" />
            <div class="grid grid-cols-2 gap-4">
              <FormField name="cardExpiry" :label="t('checkout.payment.cardExpiry')" placeholder="MM/AA" />
              <FormField name="cardCvv" :label="t('checkout.payment.cardCvv')" placeholder="123" />
            </div>
          </div>
          <p v-else-if="payment === 'pix'" class="rounded-lg bg-blue-light-50 p-4 text-sm text-blue-light-700 dark:bg-blue-light-500/10">
            {{ t('checkout.payment.pixInfo') }}
          </p>
          <p v-else-if="payment === 'boleto'" class="rounded-lg bg-warning-50 p-4 text-sm text-warning-700 dark:bg-warning-500/10">
            {{ t('checkout.payment.boletoInfo') }}
          </p>
        </div>

        <div v-else-if="step === 'review'" class="space-y-5">
          <h2 class="text-lg font-semibold text-heading">{{ t('checkout.review.title') }}</h2>
          <div class="rounded-lg border border-themed p-4">
            <p class="text-sm font-medium text-heading">{{ t('checkout.review.deliverTo') }}</p>
            <p class="mt-1 text-sm text-muted">
              {{ values.name }} — {{ values.street }}, {{ values.number }}, {{ values.district }}, {{ values.city }}/{{ values.state }}
            </p>
          </div>
          <div class="rounded-lg border border-themed p-4">
            <p class="text-sm font-medium text-heading">{{ t('checkout.review.paymentMethod') }}</p>
            <p class="mt-1 text-sm text-muted">{{ t(`checkout.payment.${payment}`) }}</p>
          </div>
          <div class="rounded-lg border border-themed p-4">
            <p class="mb-2 text-sm font-medium text-heading">{{ t('checkout.review.items') }}</p>
            <div class="space-y-2">
              <div v-for="item in cart.items" :key="item.id" class="flex items-center justify-between text-sm">
                <span class="text-body">{{ item.qty }}× {{ item.name }}</span>
                <span class="text-heading">{{ formatPrice(item.price * item.qty, lang) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Nav buttons -->
        <div class="mt-8 flex items-center justify-between gap-3">
          <button
            v-if="stepIndex > 0"
            type="button"
            class="flex h-11 items-center gap-2 rounded-lg border border-themed px-5 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
            @click="stepIndex--"
          >
            <IconBase name="arrow-left" :size="16" />
            {{ t('common.back') }}
          </button>
          <RouterLink
            v-else
            to="/carrinho"
            class="flex h-11 items-center gap-2 rounded-lg border border-themed px-5 text-sm font-medium text-body transition hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <IconBase name="arrow-left" :size="16" />
            {{ t('cart.title') }}
          </RouterLink>
          <button
            type="submit"
            class="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-medium text-white transition hover:bg-brand-600 sm:flex-none"
          >
            {{ step === 'review' ? t('checkout.review.placeOrder') : t('common.continue') }}
            <IconBase name="arrow-right" :size="16" />
          </button>
        </div>
      </div>

      <!-- Summary -->
      <div>
        <div class="surface-card sticky top-32 rounded-2xl border p-6">
          <h2 class="text-lg font-semibold text-heading">{{ t('checkout.summary') }}</h2>
          <div class="mt-4 max-h-52 space-y-3 overflow-y-auto pr-1">
            <div v-for="item in cart.items" :key="item.id" class="flex gap-3">
              <img :src="item.image" :alt="item.name" class="h-14 w-14 rounded-lg border border-themed object-cover" />
              <div class="flex flex-1 flex-col text-sm">
                <span class="line-clamp-1 text-heading">{{ item.name }}</span>
                <span class="text-xs text-muted">×{{ item.qty }}</span>
                <span class="mt-auto font-medium text-heading">{{ formatPrice(item.price * item.qty, lang) }}</span>
              </div>
            </div>
          </div>
          <div class="mt-5 space-y-2 border-t border-themed pt-4 text-sm">
            <div class="flex justify-between text-body">
              <span>{{ t('cart.subtotal') }}</span>
              <span>{{ formatPrice(cart.subtotal, lang) }}</span>
            </div>
            <div v-if="cart.discount > 0" class="flex justify-between text-success-600">
              <span>{{ t('cart.discount') }}</span>
              <span>-{{ formatPrice(cart.discount, lang) }}</span>
            </div>
            <div class="flex justify-between text-body">
              <span>{{ t('cart.shipping') }}</span>
              <span>{{ cart.shipping === 0 ? t('cart.shippingFree') : formatPrice(cart.shipping, lang) }}</span>
            </div>
            <div class="flex justify-between border-t border-themed pt-2 text-base font-bold text-heading">
              <span>{{ t('cart.total') }}</span>
              <span>{{ formatPrice(cart.total, lang) }}</span>
            </div>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as Yup from 'yup'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { useOrdersStore } from '@/stores/orders'
import { formatPrice } from '@/lib/format'
import FormField from '@/components/ui/FormField.vue'
import IconBase from '@/components/ui/IconBase.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

type PaymentMethod = 'card' | 'pix' | 'boleto'

const STEPS = ['identification', 'shipping', 'payment', 'review'] as const
type Step = (typeof STEPS)[number]

const { t, locale } = useI18n()
const lang = computed(() => locale.value)
const router = useRouter()

const auth = useAuthStore()
const cart = useCartStore()
const orders = useOrdersStore()

const stepIndex = ref(0)
const step = computed<Step>(() => STEPS[stepIndex.value])

const shippingMethod = ref<'standard' | 'express'>('standard')
const payment = ref<PaymentMethod>('card')

const req = computed(() => t('checkout.validation.required'))

const validationSchema = computed(() => {
  const r = req.value
  const schemas: Record<Step, Yup.AnyObjectSchema> = {
    identification: Yup.object({
      name: Yup.string().required(r).min(3, t('checkout.validation.min')),
      email: Yup.string().email(t('checkout.validation.email')).required(r),
      phone: Yup.string().required(r),
      cpf: Yup.string().required(r),
    }),
    shipping: Yup.object({
      zip: Yup.string().required(r),
      street: Yup.string().required(r),
      number: Yup.string().required(r),
      district: Yup.string().required(r),
      city: Yup.string().required(r),
      state: Yup.string().required(r),
    }),
    payment: Yup.object(
      payment.value === 'card'
        ? {
            cardNumber: Yup.string().required(r).min(13, t('checkout.validation.cardNumber')),
            cardName: Yup.string().required(r),
            cardExpiry: Yup.string().required(r),
            cardCvv: Yup.string().required(r).min(3, t('checkout.validation.cvv')),
          }
        : {}
    ),
    review: Yup.object({}),
  }
  return toTypedSchema(schemas[step.value])
})

const { values, handleSubmit } = useForm({
  validationSchema,
  initialValues: {
    name: auth.user?.name ?? '',
    email: auth.user?.email ?? '',
    phone: '',
    cpf: '',
    zip: auth.user?.addresses[0]?.zip ?? '',
    street: auth.user?.addresses[0]?.street ?? '',
    number: auth.user?.addresses[0]?.number ?? '',
    complement: auth.user?.addresses[0]?.complement ?? '',
    district: auth.user?.addresses[0]?.district ?? '',
    city: auth.user?.addresses[0]?.city ?? '',
    state: auth.user?.addresses[0]?.state ?? '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
  },
})

const onSubmit = handleSubmit((v) => {
  if (stepIndex.value < STEPS.length - 1) {
    stepIndex.value++
    return
  }
  const address = `${v.street}, ${v.number} - ${v.district}, ${v.city}/${v.state}`
  orders.placeOrder({
    items: cart.items,
    subtotal: cart.subtotal,
    discount: cart.discount,
    shipping: cart.shipping,
    total: cart.total,
    payment: payment.value,
    shippingAddress: address,
  })
  cart.clear()
  router.push('/pedido/confirmado')
})
</script>
