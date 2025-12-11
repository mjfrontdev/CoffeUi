<template>
  <teleport to="body">
    <div class="fixed left-4 right-4 bottom-6 z-50 flex flex-col items-start gap-2 sm:left-auto sm:w-80">
      <transition-group name="toast" tag="div" class="flex flex-col gap-2 w-full">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="rounded-xl bg-coffee-900 text-cream px-4 py-3 shadow-card dark:bg-black/90"
        >
          {{ toast.message }}
        </div>
      </transition-group>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import { useToasts } from '../composables/useToasts';

const { toasts } = useToasts();
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>

