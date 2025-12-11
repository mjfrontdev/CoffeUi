<template>
  <div class="min-h-screen bg-coffee-50 text-coffee-900 transition-colors duration-300 dark:bg-espresso dark:text-cream">
    <AppHeader :is-dark="isDark" :cart-count="cartCount" @toggle-theme="toggleTheme" />
    <main>
      <RouterView />
    </main>
    <AppFooter />
    <ToastStack />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RouterView } from 'vue-router';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import ToastStack from './components/ToastStack.vue';
import { useTheme } from './composables/useTheme';
import { useCart } from './composables/useCart';

const { theme, toggleTheme } = useTheme();
const isDark = computed(() => theme.value === 'dark');

const { cartCount } = useCart();
</script>

