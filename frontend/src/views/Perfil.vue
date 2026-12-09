<template>
  <div class="duas-colunas">
    <form v-if="perfil" class="cartao formulario" @submit.prevent="salvar">
      <h1>Meu perfil</h1>
      <p class="vazio">Usuário: <strong>{{ perfil.usuario }}</strong> · Tipo de conta: <strong>{{ perfil.perfil }}</strong></p>
      <label>Nome <input v-model="form.nome" required /></label>
      <label>E-mail <input v-model="form.email" type="email" required /></label>
      <label>Telefone <input v-model="form.telefone" placeholder="(47) 90000-0000" /></label>
      <p v-if="mensagem" :class="['alerta', ok ? 'alerta-ok' : 'alerta-erro']">{{ mensagem }}</p>
      <button class="botao">Salvar alterações</button>
    </form>

    <section class="cartao">
      <h2>Meus pedidos</h2>
      <p v-if="pedidos.length === 0" class="vazio">Você ainda não fez pedidos.</p>
      <table v-else class="tabela">
        <thead><tr><th>#</th><th>Data</th><th>Status</th><th>Total</th></tr></thead>
        <tbody>
          <tr v-for="p in pedidos" :key="p.id">
            <td>{{ p.id }}</td><td>{{ data(p.criado_em) }}</td><td>{{ p.status }}</td><td>{{ moeda(p.total) }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { api } from '../api';
import { sessao } from '../sessao';
import { moeda, data } from '../formatos';

const perfil = ref(null);
const pedidos = ref([]);
const form = reactive({ nome: '', email: '', telefone: '' });
const mensagem = ref('');
const ok = ref(false);

function preencher(p) {
  perfil.value = p;
  form.nome = p.nome;
  form.email = p.email;
  form.telefone = p.telefone || '';
}

async function salvar() {
  mensagem.value = '';
  try {
    const p = await api.put('/perfil', { nome: form.nome, email: form.email, telefone: form.telefone });
    preencher(p);
    sessao.usuario = { id: p.id, usuario: p.usuario, nome: p.nome, perfil: p.perfil };
    ok.value = true;
    mensagem.value = 'Dados atualizados com sucesso.';
  } catch (e) {
    ok.value = false;
    mensagem.value = e.message;
  }
}

onMounted(async () => {
  preencher(await api.get('/perfil'));
  pedidos.value = await api.get('/pedidos');
});
</script>
