<template>
  <header class="topo">
    <div class="container topo-conteudo">
      <RouterLink to="/" class="marca">⚡ TechStore</RouterLink>
      <nav>
        <RouterLink to="/">Produtos</RouterLink>
        <template v-if="sessao.usuario">
          <RouterLink v-if="sessao.usuario.perfil === 'gerente'" to="/gerencia">Gerência</RouterLink>
          <RouterLink v-if="sessao.usuario.perfil === 'admin'" to="/admin">Administração</RouterLink>
          <RouterLink to="/perfil">Olá, {{ primeiroNome }}</RouterLink>
          <a href="#" @click.prevent="logout">Sair</a>
        </template>
        <template v-else>
          <RouterLink to="/login">Entrar</RouterLink>
          <RouterLink to="/cadastro" class="botao botao-claro">Criar conta</RouterLink>
        </template>
      </nav>
    </div>
  </header>

  <main class="container">
    <RouterView />
  </main>

  <footer class="rodape">
    <div class="container">TechStore © 2026 · Tecnologia para quem desenvolve</div>
  </footer>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { sessao, sair } from './sessao';

const router = useRouter();
const primeiroNome = computed(() => (sessao.usuario?.nome || '').split(' ')[0]);

async function logout() {
  await sair();
  router.push('/');
}
</script>
