import { createRouter, createWebHistory } from 'vue-router';
import { sessao } from './sessao';
import Catalogo from './views/Catalogo.vue';
import Produto from './views/Produto.vue';
import Login from './views/Login.vue';
import Cadastro from './views/Cadastro.vue';
import Perfil from './views/Perfil.vue';
import Gerencia from './views/Gerencia.vue';
import Admin from './views/Admin.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Catalogo },
    { path: '/produto/:id', component: Produto },
    { path: '/login', component: Login },
    { path: '/cadastro', component: Cadastro },
    { path: '/perfil', component: Perfil, meta: { login: true } },
    { path: '/gerencia', component: Gerencia, meta: { login: true } },
    { path: '/admin', component: Admin, meta: { login: true } },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
});

router.beforeEach((to) => {
  if (to.meta.login && !sessao.usuario) return '/login';
});

export default router;
