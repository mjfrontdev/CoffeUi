import { computed, reactive } from 'vue';

export type CartItem = {
  id: number | string;
  name: string;
  price: number;
  qty: number;
};

const state = reactive<{ items: CartItem[] }>({
  items: []
});

function addItem(item: CartItem) {
  const found = state.items.find((i) => i.id === item.id);
  if (found) {
    found.qty += item.qty;
  } else {
    state.items.push({ ...item });
  }
}

function removeItem(id: CartItem['id']) {
  const idx = state.items.findIndex((i) => i.id === id);
  if (idx !== -1) state.items.splice(idx, 1);
}

function increment(id: CartItem['id']) {
  const found = state.items.find((i) => i.id === id);
  if (found) found.qty += 1;
}

function decrement(id: CartItem['id']) {
  const found = state.items.find((i) => i.id === id);
  if (found && found.qty > 1) {
    found.qty -= 1;
  } else if (found && found.qty === 1) {
    removeItem(id);
  }
}

const count = computed(() => state.items.reduce((s, i) => s + i.qty, 0));
const total = computed(() => state.items.reduce((s, i) => s + i.qty * i.price, 0));

export function useCart() {
  return {
    items: state.items,
    addItem,
    removeItem,
    increment,
    decrement,
    count,
    total
  };
}
