<template>
  <form class="cartao formulario estreito" @submit.prevent="cadastrar">
    <h1>Criar conta</h1>
    <label>Nome completo <input v-model="form.nome" required /></label>
    <label>E-mail <input v-model="form.email" type="email" required /></label>
    <label>Usuário <input v-model="form.usuario" autocomplete="username" required /></label>
    <label>Senha <input v-model="form.senha" type="password" autocomplete="new-password" minlength="6" required /></label>
    <p v-if="erro" class="alerta alerta-erro">{{ erro }}</p>
    <button class="botao">Cadastrar</button>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../api';
import { sessao } from '../sessao';

const router = useRouter();
const form = reactive({ nome: '', email: '', usuario: '', senha: '' });
const erro = ref('');

async function cadastrar() {
  erro.value = '';
  try {
    await api.post('/cadastro', form);
    sessao.usuario = await api.post('/login', { usuario: form.usuario, senha: form.senha });
    router.push('/');
  } catch (e) {
    erro.value = e.message;
  }
}
</script>
