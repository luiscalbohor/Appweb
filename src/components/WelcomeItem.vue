<template>
  <header class="menu" role="navigation" aria-label="Main navigation">
    <nav>
      <RouterLink to="/">Inicio</RouterLink>
      <RouterLink to="/contacto">Contacto</RouterLink>
      <RouterLink to="/carrito">Carrito ({{ cartCount }})</RouterLink>
    </nav>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart' // veremos Pinia abajo
import { RouterLink } from 'vue-router'

const cart = useCartStore()
const cartCount = computed(() => cart.totalItems)
</script>

<style scoped>
.menu {
  background: var(--primary);
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  padding: 14px 0;
}
.menu nav {
  text-align: center;
}
.menu a {
  color: white;
  margin: 0 14px;
  text-decoration: none;
  font-weight: 600;
}
.menu a.router-link-exact-active {
  text-decoration: underline;
}
</style>
