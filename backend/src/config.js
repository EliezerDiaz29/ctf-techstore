// Configurações gerais da API TechStore
// TODO: mover os segredos para variáveis de ambiente antes do deploy em produção

module.exports = {
  PORT: 3000,
  DB_PATH: '/data/techstore.db',
  JWT_SECRET: 'Tech$tore@2025#jwt',
  JWT_EXPIRES_IN: '8h',
  BOT_URL: process.env.BOT_URL || 'http://bot:3001',
  FRONTEND_INTERNAL_URL: process.env.FRONTEND_INTERNAL_URL || 'http://frontend'
};
