<template>
  <div class="flex min-h-screen flex-col">
    <Navbar />
    <main class="flex-1">
      <RouterView />
    </main>
    <Footer />
    <CartDrawer />
    <ToastStack />
  </div>
</template>

<script setup lang="ts">
import Navbar from './Navbar.vue'
import Footer from './Footer.vue'
import CartDrawer from '@/components/cart/CartDrawer.vue'
import ToastStack from '@/components/ui/ToastStack.vue'
</script>
