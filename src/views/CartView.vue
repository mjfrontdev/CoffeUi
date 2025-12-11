<template>
  <div class="min-h-screen bg-coffee-50 text-coffee-900 transition-colors duration-300 dark:bg-espresso dark:text-cream">
    <section class="mx-auto max-w-6xl px-6 py-12">
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm text-coffee-600 dark:text-cream/70">سبد خرید</p>
          <h1 class="mt-1 text-2xl font-bold">سفارش شما</h1>
        </div>
        <RouterLink
          to="/"
          class="rounded-full border border-coffee-200 px-4 py-2 text-sm font-semibold text-coffee-800 transition hover:-translate-y-0.5 hover:shadow-sm dark:border-cream/30 dark:text-cream"
        >
          ادامه خرید
        </RouterLink>
      </div>

      <div v-if="cart.length" class="mt-8 grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div class="space-y-4">
          <article
            v-for="item in cart"
            :key="item.id"
            class="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-card dark:bg-espresso/80"
          >
            <div class="flex items-center justify-between gap-3">
              <div>
                <h3 class="font-semibold">{{ item.name }}</h3>
                <p class="text-sm text-coffee-700 dark:text-cream/70">{{ formatToman(item.price) }}</p>
              </div>
              <button
                class="text-sm text-red-500 hover:text-red-600"
                @click="removeItem(item.id)"
                aria-label="حذف آیتم"
              >
                حذف
              </button>
            </div>
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center rounded-full border border-coffee-200 px-4 py-2 font-semibold dark:border-cream/30">
                <button
                  class="px-2 text-coffee-500 hover:text-coffee-700 dark:text-cream/70"
                  aria-label="کاهش"
                  @click="updateQty(item.id, item.qty - 1)"
                >
                  −
                </button>
                <span class="px-3">{{ item.qty }}</span>
                <button
                  class="px-2 text-coffee-500 hover:text-coffee-700 dark:text-cream/70"
                  aria-label="افزایش"
                  @click="updateQty(item.id, item.qty + 1)"
                >
                  +
                </button>
              </div>
              <div class="text-sm font-semibold text-coffee-900 dark:text-cream">
                {{ formatToman(item.price * item.qty) }}
              </div>
            </div>
          </article>
        </div>

        <aside class="rounded-2xl bg-white p-5 shadow-card dark:bg-espresso/80">
          <h3 class="text-lg font-bold">خلاصه سفارش</h3>
          <div class="mt-4 space-y-2 text-sm text-coffee-700 dark:text-cream/80">
            <div class="flex items-center justify-between">
              <span>تعداد</span>
              <span>{{ cartCount }}</span>
            </div>
            <div class="flex items-center justify-between font-semibold text-coffee-900 dark:text-cream">
              <span>مجموع</span>
              <span>{{ formatToman(cartTotal) }}</span>
            </div>
          </div>
          <button
            class="mt-5 w-full rounded-full bg-coffee-800 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-coffee-700 disabled:opacity-60"
            :disabled="cart.length === 0"
          >
            تکمیل سفارش
          </button>
        </aside>
      </div>

      <div
        v-else
        class="mt-10 rounded-2xl border border-dashed border-coffee-200 bg-white/70 p-8 text-center text-coffee-800 dark:border-espresso dark:bg-espresso/60 dark:text-cream"
      >
        سبد خرید خالی است.
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { useCart } from '../composables/useCart';

const { cart, cartCount, cartTotal, updateQty, removeItem } = useCart();

const formatToman = (value: number) =>
  new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(value) + ' تومان';
</script>

