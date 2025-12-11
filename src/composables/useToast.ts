import { ref } from 'vue';

type Toast = { id: number; message: string };

const toasts = ref<Toast[]>([]);
let id = 0;

export function useToast() {
  const addToast = (message: string, duration = 2500) => {
    const newId = ++id;
    toasts.value.push({ id: newId, message });
    setTimeout(() => dismiss(newId), duration);
  };

  const dismiss = (toastId: number) => {
    toasts.value = toasts.value.filter((t) => t.id !== toastId);
  };

  return { toasts, addToast, dismiss };
}

