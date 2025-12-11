<template>
  <div class="min-h-screen bg-coffee-50 text-coffee-900 transition-colors duration-300 dark:bg-espresso dark:text-cream">
    <section class="mx-auto max-w-6xl px-6 py-12">
      <div class="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div class="space-y-4">
          <p class="text-sm uppercase tracking-[0.25em] text-coffee-500 dark:text-latte">منو</p>
          <h1 class="font-display text-4xl text-coffee-900 dark:text-white">منوی کامل میلتیونز</h1>
          <p class="text-coffee-700 dark:text-cream/80">
            از اسپرسو کلاسیک تا نوشیدنی‌های مدرن سرد. منوی ما برای هر سلیقه‌ای یک انتخاب جذاب دارد.
          </p>
          <div class="flex gap-3">
            <button class="rounded-full bg-coffee-800 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-coffee-700">
              سفارش سریع
            </button>
            <button class="rounded-full border border-coffee-200 px-6 py-3 text-sm font-semibold text-coffee-800 transition hover:-translate-y-0.5 hover:shadow-md dark:border-cream/30 dark:text-cream">
              پیشنهاد باریستا
            </button>
          </div>
        </div>
        <div class="relative h-[360px]">
          <img
            class="h-full w-full rounded-3xl object-cover shadow-card"
            src="https://images.unsplash.com/photo-1510626176961-4b37d0b4e904?auto=format&fit=crop&w=900&q=80"
            alt="Menu hero coffee bag"
          />
          <div class="absolute -left-6 -top-6 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-coffee-800 shadow-card dark:bg-black/70 dark:text-cream">
            Beans of the day
          </div>
        </div>
      </div>
    </section>

    <section class="bg-white py-12 dark:bg-black/40">
      <div class="mx-auto max-w-6xl px-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-2xl font-bold">دسته‌بندی‌ها</h2>
          <div class="flex flex-wrap gap-2">
            <button v-for="cat in categories" :key="cat" class="rounded-full border border-coffee-200 px-4 py-2 text-sm font-semibold text-coffee-800 transition hover:-translate-y-0.5 hover:shadow-sm dark:border-cream/20 dark:text-cream">
              {{ cat }}
            </button>
          </div>
        </div>
        <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="item in menu"
            :key="item.id"
            class="flex flex-col overflow-hidden rounded-2xl bg-coffee-50 shadow-card transition hover:-translate-y-1 dark:bg-espresso/70"
          >
            <img :src="item.image" :alt="item.title" class="h-44 w-full object-cover" loading="lazy" />
            <div class="flex flex-1 flex-col gap-3 px-5 py-4">
              <div class="flex items-center justify-between">
                <h3 class="font-semibold">{{ item.title }}</h3>
                <span class="text-sm text-coffee-600 dark:text-cream/70">{{ item.price }}</span>
              </div>
              <p class="text-sm text-coffee-700 dark:text-cream/70">{{ item.desc }}</p>
              <div class="mt-auto flex items-center justify-between">
                <span class="text-xs font-semibold text-amber-500">{{ item.tag }}</span>
                <button class="rounded-full bg-coffee-700 px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-coffee-600">
                  افزودن
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-6 py-12">
      <div class="grid gap-8 lg:grid-cols-2">
        <div class="rounded-3xl bg-coffee-900 p-8 text-cream shadow-card dark:bg-black">
          <h3 class="text-2xl font-bold">Pour Over Experience</h3>
          <p class="mt-3 text-cream/80">
            تجربه‌ی متفاوت از دم‌آوری دستی با باریستاهای متخصص ما.
          </p>
          <div class="mt-6 flex flex-wrap gap-3 text-sm">
            <span class="rounded-full bg-black/30 px-4 py-2">Single Origin</span>
            <span class="rounded-full bg-black/30 px-4 py-2">Chemex</span>
            <span class="rounded-full bg-black/30 px-4 py-2">V60</span>
          </div>
        </div>
        <div class="rounded-3xl bg-white p-8 shadow-card dark:bg-espresso/80">
          <h3 class="text-2xl font-bold">Seasonal Pairings</h3>
          <ul class="mt-4 space-y-3 text-coffee-800 dark:text-cream/80">
            <li v-for="pair in pairings" :key="pair" class="flex items-center gap-3">
              <span class="h-2 w-2 rounded-full bg-coffee-700 dark:bg-latte" />
              <span>{{ pair }}</span>
            </li>
          </ul>
          <button class="mt-6 rounded-full bg-coffee-800 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-coffee-700">
            Discover More
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const categories = ['قهوه', 'کلد برو', 'فرپپه', 'بدون قهوه', 'نان و شیرینی'];

const menu = [
  {
    id: 1,
    title: 'لاته اسپانیایی',
    price: '۱۰۰,۰۰۰ تومان',
    desc: 'اسپرسو دوبل با شیر کاراملی و یخ.',
    tag: 'جدید',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    title: 'آفوگاتو',
    price: '۹۵,۰۰۰ تومان',
    desc: 'بستنی وانیلی با شات اسپرسو تازه.',
    tag: 'کلاسیک',
    image:
      'https://images.unsplash.com/photo-1432107294469-414527cb5c65?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: 'فرپپه ماچا',
    price: '۹۰,۰۰۰ تومان',
    desc: 'فرپپه ماچا با خامه سبک.',
    tag: 'سبز',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    title: 'کلد برو وانیلی',
    price: '۸۰,۰۰۰ تومان',
    desc: 'کلد برو ۱۲ ساعته با وانیل طبیعی.',
    tag: 'دم‌آوری آهسته',
    image:
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    title: 'موکای کاکائویی',
    price: '۱۱۰,۰۰۰ تومان',
    desc: 'موکای شکلات تلخ با کرم.',
    tag: 'پُرملات',
    image:
      'https://images.unsplash.com/photo-1459257868276-5e65389e2722?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    title: 'کراسان کره‌ای',
    price: '۶۰,۰۰۰ تومان',
    desc: 'کراسان فرانسوی تازه پخت.',
    tag: 'شیرینی',
    image:
      'https://images.unsplash.com/photo-1473091534298-04dcbce3278c?auto=format&fit=crop&w=600&q=80'
  }
];

const pairings = ['موکا با براونی', 'کلد برو با کروسان', 'اسپرسو با تیرامیسو', 'هات چاکلت با کوکی'].map(
  (item) => item
);
</script>

