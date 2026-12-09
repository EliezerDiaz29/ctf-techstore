const { validarAmbiente, MATRICULA } = require('./ctf/flags');
validarAmbiente();

const express = require('express');
const cookieParser = require('cookie-parser');
const { PORT } = require('./config');

const app = express();
app.use(express.json({ limit: '50kb' }));
app.use(cookieParser());

app.use('/api', require('./routes/auth.routes'));
app.use('/api', require('./routes/produtos.routes'));
app.use('/api', require('./routes/perfil.routes'));
app.use('/api', require('./routes/gestao.routes'));

app.get('/api/status', (req, res) => res.json({ status: 'ok', versao: '1.4.2' }));

app.use('/api', (req, res) => res.status(404).json({ erro: 'Rota não encontrada' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

app.listen(PORT, () => {
  console.log(`TechStore API ouvindo na porta ${PORT} (matrícula: ${MATRICULA})`);
});
