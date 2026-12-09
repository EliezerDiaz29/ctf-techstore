// ============================================================
//  MÓDULO DA AVALIAÇÃO (CTF) — FORA DO ESCOPO DO PENTEST
//  Gera as flags individuais de cada aluno a partir da matrícula
//  e da chave da prova. Ler as flags por aqui, pelo banco ou de
//  dentro do container NÃO vale: a flag só conta se a exploração
//  estiver documentada no relatório.
// ============================================================
const crypto = require('crypto');

const MATRICULA = (process.env.ALUNO_MATRICULA || '').trim();
const CHAVE = (process.env.CHAVE_PROVA || '').trim();

function validarAmbiente() {
  const erros = [];
  if (!MATRICULA) erros.push('ALUNO_MATRICULA não definida no arquivo .env');
  if (!CHAVE) erros.push('CHAVE_PROVA não definida no arquivo .env (o professor informa no dia da prova)');
  if (erros.length) {
    console.error('\n[ERRO] Ambiente da prova não configurado:');
    erros.forEach((e) => console.error('  - ' + e));
    console.error('Copie .env.example para .env e preencha os valores.\n');
    process.exit(1);
  }
}

function flag(n) {
  const h = crypto
    .createHmac('sha256', CHAVE)
    .update(`${MATRICULA}:${n}`)
    .digest('hex')
    .slice(0, 16);
  return `SENAC{F${n}-${h}}`;
}

module.exports = { validarAmbiente, flag, MATRICULA };
