// Cliente HTTP simples para a API da loja
async function requisicao(metodo, url, corpo) {
  const opcoes = { method: metodo, headers: {}, credentials: 'same-origin' };
  if (corpo !== undefined) {
    opcoes.headers['Content-Type'] = 'application/json';
    opcoes.body = JSON.stringify(corpo);
  }
  const resp = await fetch('/api' + url, opcoes);
  const dados = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const erro = new Error(dados.erro || 'Erro na requisição');
    erro.status = resp.status;
    throw erro;
  }
  return dados;
}

export const api = {
  get: (url) => requisicao('GET', url),
  post: (url, corpo) => requisicao('POST', url, corpo ?? {}),
  put: (url, corpo) => requisicao('PUT', url, corpo ?? {})
};
