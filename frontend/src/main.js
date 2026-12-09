import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { carregarSessao } from './sessao';
import './style.css';

carregarSessao().finally(() => {
  createApp(App).use(router).mount('#app');
});
