import { createRouter, createWebHistory } from 'vue-router';
import HomeView from './views/HomeView.vue';
import MenuView from './views/MenuView.vue';
import DealsView from './views/DealsView.vue';
import FavouriteView from './views/FavouriteView.vue';
import CartView from './views/CartView.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/menu', name: 'menu', component: MenuView },
    { path: '/deals', name: 'deals', component: DealsView },
    { path: '/favourite', name: 'favourite', component: FavouriteView },
    { path: '/cart', name: 'cart', component: CartView }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;

