const express = require('express');
const { db, MODERADOR_ID } = require('../db');
const { autenticar, gerarToken } = require('../auth');
const { BOT_URL, FRONTEND_INTERNAL_URL } = require('../config');

const router = express.Router();

// Lista e busca de produtos
router.get('/produtos', (req, res) => {
  const busca = req.query.busca || '';
  try {
    const sql =
      "SELECT id, nome, descricao, preco, imagem FROM produtos WHERE ativo = 1 AND nome LIKE '%" +
      busca +
      "%' ORDER BY nome";
    const produtos = db.prepare(sql).all();
    res.json(produtos);
  } catch (e) {
    res.status(500).json({ erro: 'Erro ao buscar produtos', detalhe: e.message });
  }
});

router.get('/produtos/:id', (req, res) => {
  const p = db
    .prepare('SELECT id, nome, descricao, preco, imagem FROM produtos WHERE id = ? AND ativo = 1')
    .get(req.params.id);
  if (!p) return res.status(404).json({ erro: 'Produto não encontrado' });
  res.json(p);
});

// Avaliações
router.get('/produtos/:id/avaliacoes', (req, res) => {
  const lista = db
    .prepare(
      `SELECT a.id, a.nota, a.texto, a.criado_em, u.nome AS autor
         FROM avaliacoes a JOIN usuarios u ON u.id = a.usuario_id
        WHERE a.produto_id = ? ORDER BY a.id`
    )
    .all(req.params.id);
  res.json(lista);
});

router.post('/produtos/:id/avaliacoes', autenticar, (req, res) => {
  const produto = db.prepare('SELECT id FROM produtos WHERE id = ? AND ativo = 1').get(req.params.id);
  if (!produto) return res.status(404).json({ erro: 'Produto não encontrado' });

  const nota = parseInt(req.body.nota, 10);
  const texto = String(req.body.texto || '').trim();
  if (!(nota >= 1 && nota <= 5)) return res.status(400).json({ erro: 'Nota deve ser de 1 a 5' });
  if (!texto) return res.status(400).json({ erro: 'Escreva um comentário' });
  if (texto.length > 2000) return res.status(400).json({ erro: 'Comentário muito longo' });

  const info = db
    .prepare('INSERT INTO avaliacoes (produto_id, usuario_id, nota, texto) VALUES (?, ?, ?, ?)')
    .run(produto.id, req.user.id, nota, texto);
  res.status(201).json({ id: info.lastInsertRowid, mensagem: 'Avaliação publicada' });
});

// Denúncia: a equipe de moderação revisa a página do produto
let ultimaDenuncia = 0;
router.post('/avaliacoes/:id/denunciar', autenticar, async (req, res) => {
  const aval = db.prepare('SELECT id, produto_id FROM avaliacoes WHERE id = ?').get(req.params.id);
  if (!aval) return res.status(404).json({ erro: 'Avaliação não encontrada' });

  const agora = Date.now();
  if (agora - ultimaDenuncia < 5000) {
    return res.status(429).json({ erro: 'Aguarde alguns segundos antes de denunciar novamente' });
  }
  ultimaDenuncia = agora;

  const moderador = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(MODERADOR_ID);
  try {
    await fetch(`${BOT_URL}/visitar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: `${FRONTEND_INTERNAL_URL}/produto/${aval.produto_id}`,
        token: gerarToken(moderador)
      })
    });
  } catch (e) {
    console.error('Falha ao acionar a moderação:', e.message);
    return res.status(503).json({ erro: 'Serviço de moderação indisponível' });
  }
  res.json({ mensagem: 'Denúncia recebida. A equipe de moderação vai revisar a avaliação em instantes.' });
});

module.exports = router;
