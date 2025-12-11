<template>
  <header
    class="sticky top-0 z-30 border-b border-coffee-100/60 bg-white/80 backdrop-blur dark:border-espresso/60 dark:bg-espresso/80"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
      <RouterLink to="/" class="flex items-center gap-2 font-display text-xl font-semibold">
        <span class="h-10 w-10 rounded-full border-2 border-coffee-800 dark:border-cream" aria-hidden="true"></span>
        <span class="text-coffee-900 dark:text-cream">میلتیونز</span>
      </RouterLink>

      <nav class="hidden items-center gap-6 text-sm font-semibold lg:flex">
        <RouterLink v-for="item in links" :key="item.to" :to="item.to" class="nav-link">
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2">
        <button
          @click="mobileOpen = !mobileOpen"
          class="inline-flex items-center justify-center rounded-full border border-coffee-200 p-2 text-coffee-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-espresso dark:bg-espresso dark:text-cream lg:hidden"
          aria-label="باز کردن منو"
        >
          <Bars3Icon v-if="!mobileOpen" class="h-5 w-5" />
          <XMarkIcon v-else class="h-5 w-5" />
        </button>

        <button
          @click="$emit('toggle-theme')"
          class="hidden rounded-full border border-coffee-200 px-3 py-2 text-sm font-semibold text-coffee-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-espresso dark:bg-espresso dark:text-cream sm:inline-flex"
          :aria-label="`تغییر تم به ${isDark ? 'روشن' : 'تیره'}`"
        >
          <span v-if="isDark">🌙</span>
          <span v-else>☀️</span>
        </button>
        <RouterLink
          to="/cart"
          class="inline-flex items-center gap-2 rounded-full border border-coffee-200 px-3 py-2 text-sm font-semibold text-coffee-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-espresso dark:bg-espresso dark:text-cream"
          aria-label="سبد خرید"
        >
          <ShoppingBagIcon class="h-5 w-5" />
          <span
            v-if="badgeText > 0"
            class="inline-flex min-w-[22px] justify-center rounded-full bg-coffee-700 px-2 py-[2px] text-xs font-bold text-white"
          >
            {{ badgeText }}
          </span>
        </RouterLink>
      </div>
    </div>

    <transition name="fade">
      <div v-if="mobileOpen" class="lg:hidden">
        <div class="border-t border-coffee-100 bg-white px-6 py-4 dark:border-espresso/70 dark:bg-espresso">
          <div class="flex flex-col gap-3 text-sm font-semibold">
            <RouterLink
              v-for="item in links"
              :key="item.to"
              :to="item.to"
              class="nav-link"
              @click="mobileOpen = false"
            >
              {{ item.label }}
            </RouterLink>
            <button
              @click="
                toggleTheme();
                mobileOpen = false;
              "
              class="rounded-full border border-coffee-200 px-4 py-2 text-coffee-800 transition hover:-translate-y-0.5 hover:shadow-sm dark:border-espresso dark:bg-black/30 dark:text-cream"
            >
              تغییر تم
            </button>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Bars3Icon, XMarkIcon, ShoppingBagIcon } from '@heroicons/vue/24/solid';

const props = defineProps<{
  isDark: boolean;
  cartCount?: number;
}>();

const emit = defineEmits<{
  (e: 'toggle-theme'): void;
}>();

const mobileOpen = ref(false);

const links = [
  { to: '/', label: 'خانه' },
  { to: '/menu', label: 'منو' },
  { to: '/deals', label: 'تخفیف‌ها' },
  { to: '/favourite', label: 'محبوب‌ها' }
];

const toggleTheme = () => emit('toggle-theme');

const badgeText = computed(() => props.cartCount ?? 0);
</script>

<style scoped>
.nav-link {
  @apply text-coffee-800 transition hover:text-coffee-600 dark:text-cream dark:hover:text-cream;
}
.router-link-active {
  @apply text-coffee-700 underline underline-offset-8 dark:text-cream;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

