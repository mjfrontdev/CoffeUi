<template>
  <div class="min-h-screen bg-coffee-50 text-coffee-900 transition-colors duration-300 dark:bg-espresso dark:text-cream">
    <section class="mx-auto max-w-6xl px-6 py-12">
      <div class="rounded-3xl bg-gradient-to-br from-coffee-700 via-coffee-500 to-coffee-800 p-10 text-white shadow-card dark:from-black dark:via-coffee-800 dark:to-black">
        <div class="grid gap-6 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
          <div class="space-y-4">
            <p class="text-sm uppercase tracking-[0.3em] text-white/70">تخفیف هفتگی</p>
            <h1 class="font-display text-4xl">طعم شیرین تخفیف</h1>
            <p class="text-white/80">
              تا ۳۰٪ تخفیف روی نوشیدنی‌های منتخب و ترکیب‌های اختصاصی. همین حالا سفارش بدهید.
            </p>
            <div class="flex flex-wrap gap-3 text-sm">
              <span class="rounded-full bg-white/20 px-4 py-2">یک بخر یکی هدیه</span>
              <span class="rounded-full bg-white/20 px-4 py-2">هپی‌آور ۴ تا ۶</span>
              <span class="rounded-full bg-white/20 px-4 py-2">جمعه نان رایگان</span>
            </div>
            <button class="rounded-full bg-white px-6 py-3 text-sm font-semibold text-coffee-800 transition hover:-translate-y-0.5 hover:shadow-lg">
              دریافت تخفیف
            </button>
          </div>
          <img
            class="h-64 w-full rounded-2xl object-cover shadow-lg"
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
            alt="Deal coffee"
          />
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-6 pb-12">
      <div class="flex items-center justify-between gap-3">
        <h2 class="text-2xl font-bold">پیشنهادهای محدود</h2>
        <span class="text-sm text-coffee-700 dark:text-cream/70">تا پایان این هفته</span>
      </div>
      <div class="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="item in offers"
          :key="item.id"
          class="rounded-2xl bg-white p-5 shadow-card transition hover:-translate-y-1 dark:bg-espresso/80"
        >
          <div class="flex items-center justify-between">
            <span class="rounded-full bg-coffee-100 px-3 py-1 text-xs font-semibold text-coffee-800 dark:bg-black/50 dark:text-cream">
              {{ item.tag }}
            </span>
            <span class="text-sm font-semibold text-amber-500">{{ item.off }}</span>
          </div>
          <h3 class="mt-3 text-lg font-semibold">{{ item.title }}</h3>
          <p class="text-sm text-coffee-700 dark:text-cream/70">{{ item.desc }}</p>
          <div class="mt-4 flex items-center justify-between">
            <div class="text-sm text-coffee-700 dark:text-cream/70">
              <span class="line-through opacity-60">{{ item.oldPrice }}</span>
              <span class="ml-2 font-semibold text-coffee-900 dark:text-white">{{ item.newPrice }}</span>
            </div>
            <button class="rounded-full bg-coffee-700 px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-coffee-600">
              دریافت
            </button>
          </div>
        </article>
      </div>
    </section>

    <section class="bg-cream py-12 dark:bg-black">
      <div class="mx-auto max-w-6xl px-6">
        <div class="grid gap-8 md:grid-cols-2">
          <div class="rounded-3xl bg-white p-8 shadow-card dark:bg-espresso/70">
            <h3 class="text-xl font-bold">مزایای عضویت</h3>
            <ul class="mt-4 space-y-3 text-sm text-coffee-700 dark:text-cream/80">
              <li class="flex items-center gap-2">
                <span class="text-coffee-700 dark:text-latte">★</span>
                امتیاز وفاداری برای هر خرید
              </li>
              <li class="flex items-center gap-2">
                <span class="text-coffee-700 dark:text-latte">★</span>
                دسترسی زودهنگام به طعم‌های فصلی
              </li>
              <li class="flex items-center gap-2">
                <span class="text-coffee-700 dark:text-latte">★</span>
                کوپن‌های ماهانه اختصاصی
              </li>
            </ul>
            <button class="mt-5 rounded-full bg-coffee-800 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-coffee-700">
              عضویت
            </button>
          </div>
          <div class="rounded-3xl bg-coffee-900 p-8 text-cream shadow-card dark:bg-black">
            <h3 class="text-xl font-bold">زمان‌بندی هپی‌آور</h3>
            <p class="mt-2 text-cream/80">۴ تا ۶ عصر، ۲۰٪ تخفیف روی تمامی نوشیدنی‌ها.</p>
            <div class="mt-6 grid grid-cols-3 gap-3 text-center">
              <div class="rounded-2xl bg-black/30 p-4">
                <div class="text-2xl font-bold">01</div>
                <div class="text-xs uppercase">ساعت</div>
              </div>
              <div class="rounded-2xl bg-black/30 p-4">
                <div class="text-2xl font-bold">22</div>
                <div class="text-xs uppercase">دقیقه</div>
              </div>
              <div class="rounded-2xl bg-black/30 p-4">
                <div class="text-2xl font-bold">48</div>
                <div class="text-xs uppercase">ثانیه</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const offers = [
  {
    id: 1,
    tag: 'پکیج',
    title: 'موکا + براونی',
    desc: 'یک موکا بزرگ به همراه براونی خانگی.',
    off: '-25%',
    oldPrice: '۴۵۰,۰۰۰ تومان',
    newPrice: '۳۴۰,۰۰۰ تومان'
  },
  {
    id: 2,
    tag: 'کلد برو',
    title: 'پک دو عددی کلد برو',
    desc: 'دو بطری کلد برو ۵۰۰ میلی برای اشتراک.',
    off: '-30%',
    oldPrice: '۴۰۰,۰۰۰ تومان',
    newPrice: '۲۸۰,۰۰۰ تومان'
  },
  {
    id: 3,
    tag: 'شیرینی',
    title: 'پک کروسان',
    desc: 'دو کراسان + دو اسپرسو دبل.',
    off: '-18%',
    oldPrice: '۳۳۰,۰۰۰ تومان',
    newPrice: '۲۷۰,۰۰۰ تومان'
  }
];
</script>

