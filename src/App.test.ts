import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import App from './App.vue';
import router from './router';

describe('App', () => {
  it('renders navigation and loads home view', async () => {
    const wrapper = mount(App, {
      global: {
        plugins: [router]
      }
    });

    await router.isReady();

    expect(wrapper.text()).toContain('Home');
    expect(wrapper.html()).toContain('COFFEE');
  });
});

