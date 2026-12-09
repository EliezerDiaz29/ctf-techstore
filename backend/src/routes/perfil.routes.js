const express = require('express');
const { db } = require('../db');
const { autenticar, gerarToken, definirCookieSessao } = require('../auth');

const router = express.Router();

function semSenha(u) {
  const { senha_hash, ...resto } = u;
  return resto;
}

router.get('/perfil', autenticar, (req, res) => {
  const u = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(req.user.id);
  if (!u) return res.status(404).json({ erro: 'Usuário não encontrado' });
  res.json(semSenha(u));
});

router.put('/perfil', autenticar, (req, res) => {
  const usuario = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(req.user.id);
  if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado' });

  if (req.body.perfil === 'admin') {
    return res.status(403).json({ erro: 'Alteração não permitida' });
  }

  // Atualiza os dados do usuário com o que veio do formulário
  Object.assign(usuario, req.body);

  db.prepare('UPDATE usuarios SET nome = ?, email = ?, telefone = ?, perfil = ? WHERE id = ?').run(
    usuario.nome,
    usuario.email,
    usuario.telefone,
    usuario.perfil,
    req.user.id
  );

  // Renova a sessão com os dados atualizados
  const atualizado = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(req.user.id);
  definirCookieSessao(res, gerarToken(atualizado));
  res.json(semSenha(atualizado));
});

router.get('/pedidos', autenticar, (req, res) => {
  const pedidos = db
    .prepare('SELECT id, total, status, criado_em FROM pedidos WHERE usuario_id = ? ORDER BY criado_em DESC')
    .all(req.user.id);
  res.json(pedidos);
});

module.exports = router;
