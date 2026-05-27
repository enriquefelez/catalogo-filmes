import { createRouter, createWebHistory } from '@ionic/vue-router';

import WelcomePage from '../views/WelcomePage.vue';
import ListaFilmesPage from '../views/ListaFilmesPage.vue';
import DetalhesFilmePage from '../views/DetalhesFilmePage.vue';

const routes = [
  {
    path: '/',
    redirect: '/welcome'
  },
  {
    path: '/welcome',
    component: WelcomePage
  },
  {
    path: '/filmes',
    component: ListaFilmesPage
  },
  {
    path: '/filmes/:id',
    component: DetalhesFilmePage
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;