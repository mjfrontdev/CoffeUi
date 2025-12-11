import { reactive } from 'vue';

type Toast = { id: number; message: string };

const state = reactive<{ toasts: Toast[] }>({
  toasts: []
});

let id = 0;

export function useToasts() {
  const addToast = (message: string, duration = 2500) => {
    const nextId = ++id;
    state.toasts.push({ id: nextId, message });
    setTimeout(() => {
      const idx = state.toasts.findIndex((t) => t.id === nextId);
      if (idx !== -1) state.toasts.splice(idx, 1);
    }, duration);
  };

  return {
    toasts: state.toasts,
    addToast
  };
}

