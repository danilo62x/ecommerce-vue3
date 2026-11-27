import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import StoreLayout from '@/components/layout/StoreLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: StoreLayout,
      children: [
        { path: '', name: 'home', component: () => import('@/views/HomeView.vue') },
        { path: 'produtos', name: 'catalog', component: () => import('@/views/CatalogView.vue') },
        { path: 'categoria/:slug', name: 'category', component: () => import('@/views/CategoryView.vue') },
        { path: 'busca', name: 'search', component: () => import('@/views/SearchView.vue') },
        { path: 'produto/:slug', name: 'product', component: () => import('@/views/ProductView.vue') },
        { path: 'carrinho', name: 'cart', component: () => import('@/views/CartView.vue') },
        { path: 'pedido/confirmado', name: 'order-confirmed', component: () => import('@/views/OrderConfirmedView.vue') },
        { path: 'sobre', name: 'about', component: () => import('@/views/AboutView.vue') },
        { path: 'contato', name: 'contact', component: () => import('@/views/ContactView.vue') },

        // Auth-guarded
        {
          path: 'checkout',
          name: 'checkout',
          component: () => import('@/views/CheckoutView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'conta',
          component: () => import('@/views/account/AccountLayout.vue'),
          meta: { requiresAuth: true },
          children: [
            { path: '', name: 'account', component: () => import('@/views/account/AccountOverviewView.vue') },
            { path: 'pedidos', name: 'account-orders', component: () => import('@/views/account/AccountOrdersView.vue') },
            { path: 'enderecos', name: 'account-addresses', component: () => import('@/views/account/AccountAddressesView.vue') },
            { path: 'favoritos', name: 'account-wishlist', component: () => import('@/views/account/AccountWishlistView.vue') },
          ],
        },

        { path: ':pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue') },
      ],
    },

    // Standalone (no store chrome)
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/registro',
      name: 'register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { layout: 'blank' },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
