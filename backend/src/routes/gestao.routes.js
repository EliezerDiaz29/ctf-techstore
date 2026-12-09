const express = require('express');
const { db } = require('../db');
const { autenticar, exigirPerfil } = require('../auth');
const { flag } = require('../ctf/flags');

const router = express.Router();

// ---------- Área do gerente ----------
function exigirGerente(req, res, next) {
  const u = db.prepare('SELECT perfil FROM usuarios WHERE id = ?').get(req.user.id);
  if (!u || u.perfil !== 'gerente') {
    return res.status(403).json({ erro: 'Área restrita aos gerentes da loja' });
  }
  next();
}

router.get('/gerencia/relatorio', autenticar, exigirGerente, (req, res) => {
  const resumo = db
    .prepare("SELECT COUNT(*) AS pedidos, ROUND(SUM(total), 2) AS faturamento FROM pedidos WHERE status <> 'cancelado'")
    .get();
  const porStatus = db.prepare('SELECT status, COUNT(*) AS quantidade FROM pedidos GROUP BY status').all();
  res.json({
    periodo: 'Out/2026 a Dez/2026',
    pedidos: resumo.pedidos,
    faturamento: resumo.faturamento,
    por_status: porStatus,
    codigo_conferencia: flag(3)
  });
});

// ---------- Área administrativa ----------
router.get('/admin/configuracoes', autenticar, exigirPerfil('admin'), (req, res) => {
  res.json({
    loja: 'TechStore',
    ambiente: 'producao',
    manutencao: false,
    gateway_pagamento: {
      provedor: 'PagFacil',
      chave_api: flag(1)
    },
    usuarios_cadastrados: db.prepare('SELECT COUNT(*) AS n FROM usuarios').get().n
  });
});

module.exports = router;
