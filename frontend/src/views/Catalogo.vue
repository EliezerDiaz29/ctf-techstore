<template>
  <section class="banner">
    <h1>Equipamentos para devs</h1>
    <p>Notebooks, periféricos e acessórios com entrega para todo o Brasil.</p>
    <form class="busca" @submit.prevent="buscar">
      <input v-model="termo" type="search" placeholder="Buscar produtos..." aria-label="Buscar produtos" />
      <button class="botao">Buscar</button>
    </form>
  </section>

  <p v-if="erro" class="alerta alerta-erro">{{ erro }}</p>
  <p v-else-if="!carregando && produtos.length === 0" class="vazio">Nenhum produto encontrado.</p>

  <div class="grade">
    <RouterLink v-for="p in produtos" :key="p.id" :to="`/produto/${p.id}`" class="cartao produto">
      <div class="produto-imagem">{{ p.imagem }}</div>
      <h3>{{ p.nome }}</h3>
      <p class="descricao">{{ p.descricao }}</p>
      <strong class="preco">{{ moeda(p.preco) }}</strong>
    </RouterLink>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '../api';
import { moeda } from '../formatos';

const route = useRoute();
const router = useRouter();
const termo = ref(route.query.busca || '');
const produtos = ref([]);
const erro = ref('');
const carregando = ref(false);

async function carregar() {
  carregando.value = true;
  erro.value = '';
  try {
    const q = termo.value ? '?busca=' + encodeURIComponent(termo.value) : '';
    produtos.value = await api.get('/produtos' + q);
  } catch (e) {
    produtos.value = [];
    erro.value = e.message;
  } finally {
    carregando.value = false;
  }
}

function buscar() {
  router.replace({ query: termo.value ? { busca: termo.value } : {} });
  carregar();
}

onMounted(carregar);
</script>
