<template>
  <form class="cartao formulario estreito" @submit.prevent="entrar">
    <h1>Entrar</h1>
    <label>Usuário <input v-model="usuario" autocomplete="username" required /></label>
    <label>Senha <input v-model="senha" type="password" autocomplete="current-password" required /></label>
    <p v-if="erro" class="alerta alerta-erro">{{ erro }}</p>
    <button class="botao">Entrar</button>
    <p class="vazio">Ainda não tem conta? <RouterLink to="/cadastro">Cadastre-se</RouterLink></p>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../api';
import { sessao } from '../sessao';

const router = useRouter();
const usuario = ref('');
const senha = ref('');
const erro = ref('');

async function entrar() {
  erro.value = '';
  try {
    sessao.usuario = await api.post('/login', { usuario: usuario.value, senha: senha.value });
    router.push('/');
  } catch (e) {
    erro.value = e.message;
  }
}
</script>
