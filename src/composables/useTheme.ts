import { onMounted, ref } from 'vue';

const storageKey = 'miltons-theme';
type Theme = 'light' | 'dark';

const theme = ref<Theme>('light');

const applyThemeClass = (value: Theme) => {
  const root = document.documentElement;
  if (value === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
};

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
    applyThemeClass(theme.value);
    localStorage.setItem(storageKey, theme.value);
  };

  onMounted(() => {
    const saved = localStorage.getItem(storageKey) as Theme | null;
    if (saved === 'dark' || saved === 'light') {
      theme.value = saved;
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme.value = 'dark';
    }
    applyThemeClass(theme.value);
  });

  return { theme, toggleTheme };
}

