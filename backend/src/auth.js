const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('./config');
const { MODERADOR_ID } = require('./db');
const { flag } = require('./ctf/flags');

function gerarToken(usuario) {
  const payload = {
    id: usuario.id,
    usuario: usuario.usuario,
    nome: usuario.nome,
    perfil: usuario.perfil
  };
  // A equipe de moderação recebe a chave usada pelo painel interno de moderação
  if (usuario.id === MODERADOR_ID) {
    payload.chave_moderacao = flag(4);
  }
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN, algorithm: 'HS256' });
}

function definirCookieSessao(res, token) {
  // O frontend lê o cookie para saber quem está logado
  res.cookie('token', token, { httpOnly: false, sameSite: 'lax', path: '/' });
}

function autenticar(req, res, next) {
  const header = req.headers.authorization || '';
  const token = req.cookies.token || (header.startsWith('Bearer ') ? header.slice(7) : null);
  if (!token) return res.status(401).json({ erro: 'Faça login para continuar' });
  try {
    req.user = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
    next();
  } catch (e) {
    return res.status(401).json({ erro: 'Sessão inválida ou expirada' });
  }
}

function exigirPerfil(perfil) {
  return (req, res, next) => {
    if (req.user.perfil !== perfil) {
      return res.status(403).json({ erro: 'Acesso negado' });
    }
    next();
  };
}

module.exports = { gerarToken, definirCookieSessao, autenticar, exigirPerfil };
