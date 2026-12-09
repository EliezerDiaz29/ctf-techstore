<template>
  <p v-if="erro" class="alerta alerta-erro">{{ erro }}</p>

  <template v-if="produto">
    <RouterLink to="/" class="voltar">← Voltar aos produtos</RouterLink>
    <section class="cartao detalhe">
      <div class="produto-imagem grande">{{ produto.imagem }}</div>
      <div>
        <h1>{{ produto.nome }}</h1>
        <p>{{ produto.descricao }}</p>
        <strong class="preco grande">{{ moeda(produto.preco) }}</strong>
        <p class="parcelas">ou 10x de {{ moeda(produto.preco / 10) }} sem juros</p>
      </div>
    </section>

    <section class="avaliacoes">
      <h2>Avaliações dos clientes</h2>
      <p v-if="avaliacoes.length === 0" class="vazio">Este produto ainda não tem avaliações.</p>

      <article v-for="a in avaliacoes" :key="a.id" :id="`avaliacao-${a.id}`" class="cartao avaliacao">
        <header>
          <span class="estrelas">{{ estrelas(a.nota) }}</span>
          <strong>{{ a.autor }}</strong>
          <span class="data">{{ data(a.criado_em) }}</span>
          <button
            v-if="sessao.usuario"
            class="link-denuncia"
            title="Denunciar avaliação ao moderador"
            @click="denunciar(a.id)"
          >
            Denunciar
          </button>
        </header>
        <!-- As avaliações aceitam formatação simples (negrito, itálico) -->
        <div class="texto" v-html="a.texto"></div>
      </article>

      <p v-if="aviso" class="alerta alerta-ok">{{ aviso }}</p>

      <form v-if="sessao.usuario" class="cartao formulario" @submit.prevent="enviar">
        <h3>Escreva sua avaliação</h3>
        <label>
          Nota
          <select v-model="nota">
            <option v-for="n in [5, 4, 3, 2, 1]" :key="n" :value="n">{{ estrelas(n) }}</option>
          </select>
        </label>
        <label>
          Comentário
          <textarea v-model="texto" rows="4" placeholder="Conte o que achou do produto. Você pode usar <b>negrito</b> e <i>itálico</i>."></textarea>
        </label>
        <p v-if="erroForm" class="alerta alerta-erro">{{ erroForm }}</p>
        <button class="botao">Publicar avaliação</button>
      </form>
      <p v-else class="vazio"><RouterLink to="/login">Entre</RouterLink> para avaliar este produto.</p>
    </section>
  </template>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { api } from '../api';
import { sessao } from '../sessao';
import { moeda, data, estrelas } from '../formatos';

const route = useRoute();
const id = route.params.id;
const produto = ref(null);
const avaliacoes = ref([]);
const erro = ref('');
const nota = ref(5);
const texto = ref('');
const erroForm = ref('');
const aviso = ref('');

async function carregarAvaliacoes() {
  avaliacoes.value = await api.get(`/produtos/${id}/avaliacoes`);
}

async function enviar() {
  erroForm.value = '';
  try {
    await api.post(`/produtos/${id}/avaliacoes`, { nota: nota.value, texto: texto.value });
    texto.value = '';
    nota.value = 5;
    await carregarAvaliacoes();
  } catch (e) {
    erroForm.value = e.message;
  }
}

async function denunciar(idAvaliacao) {
  if (!confirm('Enviar esta avaliação para análise da moderação?')) return;
  try {
    const r = await api.post(`/avaliacoes/${idAvaliacao}/denunciar`);
    aviso.value = r.mensagem;
  } catch (e) {
    aviso.value = e.message;
  }
}

onMounted(async () => {
  try {
    produto.value = await api.get(`/produtos/${id}`);
    await carregarAvaliacoes();
  } catch (e) {
    erro.value = e.message;
  }
});
</script>
