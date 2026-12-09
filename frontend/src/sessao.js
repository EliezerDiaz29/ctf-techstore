import { reactive } from 'vue';
import { api } from './api';

export const sessao = reactive({ usuario: null });

export async function carregarSessao() {
  // O token de sessão fica no cookie "token"
  if (!document.cookie.includes('token=')) {
    sessao.usuario = null;
    return;
  }
  try {
    sessao.usuario = await api.get('/me');
  } catch {
    sessao.usuario = null;
  }
}

export async function sair() {
  await api.post('/logout');
  sessao.usuario = null;
}
