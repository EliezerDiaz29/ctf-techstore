<template>
  <section class="cartao">
    <h1>Painel da gerência</h1>
    <p v-if="erro" class="alerta alerta-erro">{{ erro }}</p>
    <template v-if="relatorio">
      <p class="vazio">Período: {{ relatorio.periodo }}</p>
      <div class="indicadores">
        <div><span>Pedidos</span><strong>{{ relatorio.pedidos }}</strong></div>
        <div><span>Faturamento</span><strong>{{ moeda(relatorio.faturamento) }}</strong></div>
      </div>
      <table class="tabela">
        <thead><tr><th>Status</th><th>Quantidade</th></tr></thead>
        <tbody>
          <tr v-for="s in relatorio.por_status" :key="s.status"><td>{{ s.status }}</td><td>{{ s.quantidade }}</td></tr>
        </tbody>
      </table>
      <p class="conferencia">Código de conferência do relatório: <code>{{ relatorio.codigo_conferencia }}</code></p>
    </template>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../api';
import { moeda } from '../formatos';

const relatorio = ref(null);
const erro = ref('');

onMounted(async () => {
  try {
    relatorio.value = await api.get('/gerencia/relatorio');
  } catch (e) {
    erro.value = e.message;
  }
});
</script>
