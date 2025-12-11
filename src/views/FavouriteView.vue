<template>
  <div class="min-h-screen bg-coffee-50 text-coffee-900 transition-colors duration-300 dark:bg-espresso dark:text-cream">
    <section class="mx-auto max-w-6xl px-6 py-12">
      <div class="grid gap-10 lg:grid-cols-[0.9fr,1.1fr] lg:items-center">
        <div class="space-y-4">
          <p class="text-sm uppercase tracking-[0.25em] text-coffee-500 dark:text-latte">Favourite</p>
          <h1 class="font-display text-4xl text-coffee-900 dark:text-white">Your curated list</h1>
          <p class="text-coffee-700 dark:text-cream/80">
            نوشیدنی‌های محبوب شما همیشه در دسترسند. هر زمان خواستید دوباره سفارش دهید یا تغییرشان دهید.
          </p>
          <button class="rounded-full bg-coffee-800 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-coffee-700">
            سفارش مجدد
          </button>
        </div>
        <div class="rounded-3xl bg-white p-6 shadow-card dark:bg-espresso/70">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold">نوشیدنی‌های ذخیره‌شده</h3>
            <span class="text-sm text-coffee-600 dark:text-cream/70">({{ favourites.length }})</span>
          </div>
          <ul class="mt-4 space-y-4">
            <li
              v-for="item in favourites"
              :key="item.id"
              class="flex items-center gap-4 rounded-2xl border border-coffee-100 bg-coffee-50 p-4 dark:border-cream/20 dark:bg-black/40"
            >
              <img :src="item.image" :alt="item.name" class="h-16 w-16 rounded-xl object-cover" loading="lazy" />
              <div class="flex-1">
                <div class="flex items-center justify-between gap-2">
                  <h4 class="font-semibold">{{ item.name }}</h4>
                  <span class="text-sm text-coffee-600 dark:text-cream/70">{{ item.price }}</span>
                </div>
                <p class="text-sm text-coffee-700 dark:text-cream/70">{{ item.note }}</p>
              </div>
              <button class="rounded-full bg-coffee-700 px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-coffee-600">
                سفارش مجدد
              </button>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="bg-cream py-12 dark:bg-black">
      <div class="mx-auto max-w-6xl px-6">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 class="text-2xl font-bold">Loyalty Score</h3>
            <p class="text-coffee-700 dark:text-cream/70">هرچه بیشتر سفارش دهید، پاداش بیشتری می‌گیرید.</p>
          </div>
          <div class="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
            <div class="rounded-2xl bg-white p-4 shadow-card dark:bg-espresso/70">
              <div class="text-2xl font-bold">1200</div>
              <div class="text-xs uppercase text-coffee-700 dark:text-cream/70">Points</div>
            </div>
            <div class="rounded-2xl bg-white p-4 shadow-card dark:bg-espresso/70">
              <div class="text-2xl font-bold">08</div>
              <div class="text-xs uppercase text-coffee-700 dark:text-cream/70">Free Drinks</div>
            </div>
            <div class="rounded-2xl bg-white p-4 shadow-card dark:bg-espresso/70">
              <div class="text-2xl font-bold">05</div>
              <div class="text-xs uppercase text-coffee-700 dark:text-cream/70">Rewards</div>
            </div>
            <div class="rounded-2xl bg-white p-4 shadow-card dark:bg-espresso/70">
              <div class="text-2xl font-bold">Gold</div>
              <div class="text-xs uppercase text-coffee-700 dark:text-cream/70">Tier</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-6 py-12">
      <h3 class="text-xl font-bold">What people love</h3>
      <div class="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="review in reviews"
          :key="review.id"
          class="rounded-2xl bg-white p-5 shadow-card dark:bg-espresso/80"
        >
          <div class="flex items-center justify-between">
            <div class="font-semibold">{{ review.name }}</div>
            <span class="text-amber-500">★★★★★</span>
          </div>
          <p class="mt-3 text-sm text-coffee-700 dark:text-cream/70">{{ review.text }}</p>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const favourites = [
  {
    id: 1,
    name: 'لاته اسپانیایی',
    price: '۱۰۰,۰۰۰ تومان',
    note: 'شیر بیشتر، یخ کمتر',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 2,
    name: 'موکا کرمی',
    price: '۱۱۰,۰۰۰ تومان',
    note: 'خامه اضافه',
    image:
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 3,
    name: 'کلد برو وانیل',
    price: '۹۰,۰۰۰ تومان',
    note: 'بدون شیرین‌کننده',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80'
  }
];

const reviews = [
  {
    id: 1,
    name: 'Niloofar',
    text: 'طعم پایدار و ارسال سریع. اسپانیش لته‌شون بی‌نظیره!'
  },
  {
    id: 2,
    name: 'Arman',
    text: 'همیشه سفارش‌های محبوبم ذخیره هست و سریع تکرار می‌کنم.'
  },
  {
    id: 3,
    name: 'Sara',
    text: 'تم دارک اپلیکیشن عالیه مخصوصاً شب‌ها که سفارش می‌دم.'
  }
];
</script>

