<template>
  <footer class="bg-coffee-900 text-cream dark:bg-black/90">
    <div class="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-4">
      <div class="space-y-3">
        <h4 class="text-lg font-bold">میلتیونز</h4>
        <p class="text-sm leading-relaxed text-cream/80">
          قهوه تخصصی، سرویس سریع و طعم‌های خاص برای هر سلیقه.
        </p>
      </div>
      <div class="space-y-3">
        <h5 class="font-semibold">صفحات</h5>
        <div class="flex flex-col gap-2 text-sm text-cream/80">
          <RouterLink to="/">خانه</RouterLink>
          <RouterLink to="/menu">منو</RouterLink>
          <RouterLink to="/deals">تخفیف‌ها</RouterLink>
          <RouterLink to="/favourite">محبوب‌ها</RouterLink>
        </div>
      </div>
      <div class="space-y-3">
        <h5 class="font-semibold">لینک‌ها</h5>
        <div class="flex flex-col gap-2 text-sm text-cream/80">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Pinterest</a>
          <a href="#">LinkedIn</a>
        </div>
      </div>
      <div class="space-y-3">
        <h5 class="font-semibold">ارتباط</h5>
        <div class="flex flex-col gap-2 text-sm text-cream/80">
          <span>📍 تهران، خیابان مثال، پلاک ۱۲۳</span>
          <a href="tel:+982112345678" class="hover:text-white">+98 21 1234 5678</a>
          <a href="mailto:info@miltons.com" class="hover:text-white">info@miltons.com</a>
          <a href="#" class="hover:text-white">www.miltons.com</a>
        </div>
      </div>
    </div>
    <div class="border-t border-cream/20 py-4 text-center text-xs text-cream/70">
      تمام حقوق برای میلتیونز محفوظ است
    </div>
  </footer>
</template>

