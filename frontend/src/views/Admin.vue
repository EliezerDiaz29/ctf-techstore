<template>
  <section class="cartao">
    <h1>Administração</h1>
    <p v-if="erro" class="alerta alerta-erro">{{ erro }}</p>
    <template v-if="config">
      <table class="tabela">
        <tbody>
          <tr><th>Loja</th><td>{{ config.loja }}</td></tr>
          <tr><th>Ambiente</th><td>{{ config.ambiente }}</td></tr>
          <tr><th>Modo manutenção</th><td>{{ config.manutencao ? 'Ativo' : 'Inativo' }}</td></tr>
          <tr><th>Usuários cadastrados</th><td>{{ config.usuarios_cadastrados }}</td></tr>
          <tr><th>Gateway de pagamento</th><td>{{ config.gateway_pagamento.provedor }}</td></tr>
          <tr><th>Chave da API do gateway</th><td><code>{{ config.gateway_pagamento.chave_api }}</code></td></tr>
        </tbody>
      </table>
    </template>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../api';

const config = ref(null);
const erro = ref('');

onMounted(async () => {
  try {
    config.value = await api.get('/admin/configuracoes');
  } catch (e) {
    erro.value = e.message;
  }
});
</script>
