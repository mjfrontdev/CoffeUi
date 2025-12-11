<template>
  <div class="bg-coffee-50 text-coffee-900 transition-colors duration-300 dark:bg-espresso dark:text-cream">
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-cream via-coffee-50 to-white dark:from-black dark:via-espresso dark:to-black" />
      <div class="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-coffee-100 dark:border-espresso" />
      <div class="absolute left-10 top-12 h-80 w-80 rounded-full border border-coffee-200 dark:border-espresso" />
      <div class="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-10 lg:flex-row lg:py-16">
        <div class="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div class="space-y-6">
            <TypewriterText
              class="text-sm uppercase tracking-[0.3em] text-coffee-500 dark:text-latte block"
              :text="'وقت استراحت با'"
              :speed="30"
            />
            <h1 class="font-display text-4xl leading-tight text-coffee-900 dark:text-white sm:text-5xl">
              <TypewriterText :text="'قهوه، شکلات و انرژی'" :speed="28" :start-delay="200" />
            </h1>
            <p class="text-coffee-700 dark:text-cream/80 mt-2">
              <TypewriterText
                :text="'نوشیدنی لذت‌بخش با ترکیب کاکائو و قهوه، آماده در چند ثانیه برای یک انرژی دلنشین.'"
                :speed="16"
                :start-delay="400"
              />
            </p>
            <div class="flex gap-3">
              <button
                class="rounded-full bg-coffee-800 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-coffee-700"
              >
                سفارش بده
              </button>
              <button
                class="rounded-full border border-coffee-200 px-6 py-3 text-sm font-semibold text-coffee-800 transition hover:-translate-y-0.5 hover:shadow-md dark:border-cream/30 dark:text-cream"
              >
                مشاهده منو
              </button>
            </div>
          </div>

          <div class="relative flex justify-center">
            <div
              class="relative h-[360px] w-[360px] max-w-full overflow-hidden rounded-full bg-white/70 shadow-card backdrop-blur dark:bg-black/60"
            >
              <transition name="fade" mode="out-in">
                <img
                  :key="heroSlides[currentHero].src"
                  class="h-full w-full object-cover"
                  :src="heroSlides[currentHero].src"
                  :alt="heroSlides[currentHero].alt"
                />
              </transition>
            </div>
            <div class="pointer-events-none absolute inset-0" aria-hidden="true"></div>
            <div class="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 text-4xl text-coffee-300 dark:text-cream/20">
              <button
                class="rounded-full bg-white/60 p-2 text-sm shadow hover:bg-white dark:bg-black/50 dark:text-cream"
                @click="prevHero"
                aria-label="قبلی"
              >
                ‹
              </button>
              <button
                class="rounded-full bg-white/60 p-2 text-sm shadow hover:bg-white dark:bg-black/50 dark:text-cream"
                @click="nextHero"
                aria-label="بعدی"
              >
                ›
              </button>
            </div>
            <div class="absolute -bottom-12 left-1/2 flex -translate-x-1/2 gap-2">
              <button
                v-for="(item, idx) in heroSlides"
                :key="item.src"
                @click="goHero(idx)"
                class="h-2.5 w-2.5 rounded-full transition"
                :class="idx === currentHero ? 'bg-coffee-700' : 'bg-coffee-200 dark:bg-cream/30'"
                :aria-label="`اسلاید ${idx + 1}`"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-5xl px-6 py-10">
      <div class="flex flex-wrap items-center gap-4 text-sm font-semibold">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="tab"
          :class="activeTab === tab.key ? 'tab-active' : ''"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
    </section>

    <section class="mx-auto grid max-w-6xl gap-10 px-6 pb-16 lg:grid-cols-[1.1fr,0.9fr]">
      <div class="grid place-items-center">
        <div class="relative">
          <img
            class="h-24 w-24 object-cover"
            src="https://images.unsplash.com/photo-1459257868276-5e65389e2722?auto=format&fit=crop&w=300&q=80"
            alt="Espresso beans"
          />
          <img
            class="relative z-10 mt-4 h-80 w-80 object-cover"
            src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80"
            alt="Milton's choco coffee"
          />
        </div>
      </div>
      <div class="space-y-4">
        <h2 class="text-2xl font-bold">موکای شکلاتی میلتیونز</h2>
        <div class="flex items-center gap-2 text-amber-500" aria-label="Rating 4.5 stars">
          <span>★★★★★</span>
          <span class="text-sm text-coffee-600 dark:text-cream/70">(4.5)</span>
        </div>
        <p class="text-xl font-semibold text-coffee-800 dark:text-white">{{ formatToman(heroPrice) }}</p>
        <p class="leading-relaxed text-coffee-700 dark:text-cream/80">
          موکای شکلاتی با اسپرسو پرقدرت و شیر خامه‌ای؛ هم سرد و هم گرم خوشمزه است و می‌توانید مطابق سلیقه خود سفارشی کنید.
        </p>
        <div class="flex items-center gap-4">
          <div class="flex items-center rounded-full border border-coffee-200 px-4 py-2 font-semibold dark:border-cream/30">
            <button
              class="px-2 text-coffee-500 hover:text-coffee-700 dark:text-cream/70"
              aria-label="کاهش"
              @click="decHero()"
            >
              −
            </button>
            <span class="px-3">{{ heroQty }}</span>
            <button
              class="px-2 text-coffee-500 hover:text-coffee-700 dark:text-cream/70"
              aria-label="افزایش"
              @click="incHero()"
            >
              +
            </button>
          </div>
          <button
            class="rounded-full bg-coffee-700 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-coffee-600"
            @click="addHeroToCart()"
          >
            افزودن به سبد
          </button>
        </div>
        <p class="text-sm text-coffee-700 dark:text-cream/70">
          آیتم‌های سبد: {{ cartCount }} | مجموع: {{ formatToman(cartTotal) }}
        </p>
      </div>
    </section>

    <section class="bg-white py-14 dark:bg-espresso/80">
      <div class="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr,1.1fr]">
        <div class="space-y-3">
          <h3 class="text-xl font-bold">بهترین طعم از فرایند تازه‌برشت</h3>
          <p class="text-coffee-700 dark:text-cream/70">
            از دانه تا فنجان در سه مرحله؛ برداشت، برشته‌کاری و دم‌آوری برای ساخت یک فنجان کامل.
          </p>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          <FeatureCard title="برشته‌کاری دستی" icon="🤲" />
          <FeatureCard title="تجارت مستقیم" icon="☕" />
          <FeatureCard title="طعم ارگانیک" icon="🌱" />
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-6 py-14">
      <h3 class="mb-8 text-center text-xl font-bold">طعم‌های پرطرفدار</h3>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="item in filteredFlavours"
          :key="item.id"
          class="flex flex-col items-center rounded-2xl bg-white p-4 shadow-card transition hover:-translate-y-1 dark:bg-espresso/80"
        >
          <span class="mb-2 rounded-full bg-coffee-100 px-3 py-1 text-xs font-semibold text-coffee-800 dark:bg-black/40 dark:text-cream">
            {{ item.badge }}
          </span>
          <img
            class="h-44 w-full rounded-xl object-cover"
            :src="item.image"
            :alt="item.name"
            loading="lazy"
          />
          <div class="mt-4 space-y-2 text-center">
            <h4 class="font-semibold">{{ item.name }}</h4>
            <p class="text-sm text-coffee-700 dark:text-cream/70">{{ item.desc }}</p>
            <div class="flex items-center justify-center gap-3">
              <span class="text-sm font-semibold text-coffee-900 dark:text-white">{{ formatToman(item.price) }}</span>
              <button
                class="rounded-full bg-coffee-700 px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-coffee-600"
                @click="addToCart(item)"
              >
                افزودن
              </button>
            </div>
          </div>
        </article>
        <p
          v-if="filteredFlavours.length === 0"
          class="col-span-full rounded-2xl border border-dashed border-coffee-200 bg-white/70 p-6 text-center text-sm text-coffee-700 dark:border-espresso dark:bg-espresso/60 dark:text-cream"
        >
          موردی در این دسته نیست.
        </p>
      </div>
    </section>

    <section class="bg-cream py-12 dark:bg-black">
      <div class="mx-auto grid max-w-5xl items-center gap-8 px-6 lg:grid-cols-2">
        <div>
          <h3 class="text-xl font-bold">خبرنامه تخفیف و محصولات جدید</h3>
          <p class="mt-2 text-coffee-700 dark:text-cream/70">
            با عضویت در خبرنامه، از پیشنهادهای ویژه و محصولات جدید باخبر شوید.
          </p>
          <form class="mt-5 flex flex-col gap-3 sm:flex-row" @submit.prevent>
            <label class="sr-only" for="email">ایمیل</label>
            <input
              id="email"
              type="email"
              required
              placeholder="ایمیل شما..."
              class="w-full rounded-full border border-coffee-200 bg-white px-4 py-3 text-sm text-coffee-900 outline-none transition focus:border-coffee-500 focus:ring-2 focus:ring-coffee-100 dark:border-cream/30 dark:bg-espresso dark:text-cream"
            />
            <button
              type="submit"
              class="rounded-full bg-coffee-800 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-coffee-700"
            >
              عضویت
            </button>
          </form>
        </div>
        <div class="flex justify-center">
          <img
            class="max-h-64 rounded-2xl object-cover shadow-card"
            src="https://images.unsplash.com/photo-1510626176961-4b37d0b4e904?auto=format&fit=crop&w=700&q=80"
            alt="Coffee bag and cup"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, onMounted, onUnmounted, ref } from 'vue';
import { useCart } from '../composables/useCart';
import { useToasts } from '../composables/useToasts';
import TypewriterText from '../components/TypewriterText.vue';

const FeatureCard = defineComponent({
  props: {
    title: { type: String, required: true },
    icon: { type: String, required: true }
  },
  template: `
    <div class="rounded-2xl bg-coffee-900 text-cream px-5 py-6 text-center shadow-card dark:bg-black/60">
      <div class="text-2xl" aria-hidden="true">{{ icon }}</div>
      <p class="mt-3 font-semibold">{{ title }}</p>
    </div>
  `
});

const heroSlides = [
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    alt: 'فنجان کاپوچینو با طرح لاته آرت'
  },
  {
    src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    alt: 'موکای سرد با خامه'
  },
  {
    src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80',
    alt: 'قهوه و بیسکویت'
  }
];

const currentHero = ref(0);
let heroTimer: number | null = null;

const nextHero = () => {
  currentHero.value = (currentHero.value + 1) % heroSlides.length;
};
const prevHero = () => {
  currentHero.value = (currentHero.value - 1 + heroSlides.length) % heroSlides.length;
};
const goHero = (idx: number) => {
  currentHero.value = idx;
};

const startHero = () => {
  stopHero();
  heroTimer = window.setInterval(nextHero, 5000);
};
const stopHero = () => {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
};

onMounted(startHero);
onUnmounted(stopHero);

const heroQty = ref(2);
const heroPrice = 125000;

const { addItem, count, total } = useCart();
const { addToast } = useToasts();

const tabs = [
  { key: 'coffee', label: 'قهوه' },
  { key: 'tea', label: 'چای سرد' },
  { key: 'beverage', label: 'نوشیدنی' },
  { key: 'juice', label: 'آبمیوه' }
];
const activeTab = ref('coffee');

const formatToman = (value: number) =>
  new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(value) + ' تومان';

const incHero = () => {
  heroQty.value += 1;
};
const decHero = () => {
  if (heroQty.value > 1) heroQty.value -= 1;
};

const addHeroToCart = () => {
  addItem({ id: 'hero', name: 'موکای شکلاتی میلتیونز', price: heroPrice, qty: heroQty.value });
  addToast('به سبد اضافه شد');
};

const cartCount = computed(() => count.value);
const cartTotal = computed(() => total.value);

const flavours = [
  {
    id: 1,
    badge: 'شکلاتی',
    name: 'هات چاکلت برشته با شیر',
    desc: 'کاکائو دست‌برشت با شیر تازه و فوم سبک.',
    price: 90000,
    category: 'coffee',
    image:
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 5,
    badge: 'شیرینی',
    name: 'کیک قهوه بادام',
    desc: 'کیک نرم با بادام برشته و کرم قهوه.',
    price: 65000,
    category: 'coffee',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 2,
    badge: 'کارامل',
    name: 'لته کارامل سرد',
    desc: 'لته خنک با کارامل خانگی و یخ.',
    price: 85000,
    category: 'coffee',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 6,
    badge: 'وانیلی',
    name: 'شیک وانیل خامه‌ای',
    desc: 'شیک خنک با وانیل طبیعی و خامه سبک.',
    price: 88000,
    category: 'beverage',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 3,
    badge: 'موکا',
    name: 'فرپپه موکا خامه‌ای',
    desc: 'موکا با خامه سبک و دو شات اسپرسو.',
    price: 95000,
    category: 'beverage',
    image:
      'https://images.unsplash.com/photo-1432107294469-414527cb5c65?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 4,
    badge: 'وانیلی',
    name: 'کلد برو وانیل',
    desc: 'کلد برو نرم با عطر وانیل طبیعی.',
    price: 75000,
    category: 'tea',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 7,
    badge: 'میوه‌ای',
    name: 'چای سرد هلو',
    desc: 'چای سرد تازه‌دم با طعم هلو و یخ فراوان.',
    price: 70000,
    category: 'tea',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 8,
    badge: 'آبمیوه',
    name: 'آب پرتقال تازه',
    desc: 'پرتقال تازه فشرده شده، بدون شکر افزوده.',
    price: 60000,
    category: 'juice',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80'
  }
];

const filteredFlavours = computed(() => flavours.filter((f) => f.category === activeTab.value));

const addToCart = (item: (typeof flavours)[number]) => {
  addItem({ id: item.id, name: item.name, price: item.price, qty: 1 });
  addToast('به سبد اضافه شد');
};
</script>

<style scoped>
.tab {
  @apply rounded-full border border-transparent px-5 py-2 transition hover:border-coffee-300 hover:bg-white hover:shadow-sm dark:bg-espresso;
}
.tab-active {
  @apply rounded-full bg-white px-5 py-2 text-coffee-800 shadow-card dark:bg-espresso dark:text-cream;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.98);
}

.text-anim {
  opacity: 0;
  transform: translateY(12px);
  animation: heroText 0.9s ease forwards;
}
.delay-0 {
  animation-delay: 0.05s;
}
.delay-1 {
  animation-delay: 0.2s;
}
.delay-2 {
  animation-delay: 0.35s;
}

@keyframes heroText {
  0% {
    opacity: 0;
    transform: translateY(12px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

