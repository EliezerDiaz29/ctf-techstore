const express = require('express');
const bcrypt = require('bcryptjs');
const { db } = require('../db');
const { gerarToken, definirCookieSessao, autenticar } = require('../auth');

const router = express.Router();

router.post('/cadastro', (req, res) => {
  const { usuario, nome, email, senha } = req.body || {};
  if (!usuario || !nome || !email || !senha) {
    return res.status(400).json({ erro: 'Preencha todos os campos' });
  }
  if (String(senha).length < 6) {
    return res.status(400).json({ erro: 'A senha deve ter pelo menos 6 caracteres' });
  }
  const existe = db.prepare('SELECT id FROM usuarios WHERE usuario = ?').get(usuario);
  if (existe) return res.status(409).json({ erro: 'Usuário já cadastrado' });

  const info = db
    .prepare('INSERT INTO usuarios (usuario, nome, email, senha_hash, perfil) VALUES (?, ?, ?, ?, ?)')
    .run(usuario, nome, email, bcrypt.hashSync(String(senha), 10), 'cliente');
  res.status(201).json({ id: info.lastInsertRowid, mensagem: 'Cadastro realizado' });
});

router.post('/login', (req, res) => {
  const { usuario, senha } = req.body || {};
  const u = db.prepare('SELECT * FROM usuarios WHERE usuario = ?').get(usuario || '');
  if (!u || !bcrypt.compareSync(String(senha || ''), u.senha_hash)) {
    return res.status(401).json({ erro: 'Usuário ou senha inválidos' });
  }
  const token = gerarToken(u);
  definirCookieSessao(res, token);
  res.json({ id: u.id, usuario: u.usuario, nome: u.nome, perfil: u.perfil });
});

router.post('/logout', (req, res) => {
  res.clearCookie('token', { path: '/' });
  res.json({ mensagem: 'Sessão encerrada' });
});

router.get('/me', autenticar, (req, res) => {
  const { id, usuario, nome, perfil } = req.user;
  res.json({ id, usuario, nome, perfil });
});

module.exports = router;
