const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const { DB_PATH } = require('./config');
const { flag } = require('./ctf/flags');

// O banco é recriado a cada inicialização: reiniciar o container restaura o estado original.
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
if (fs.existsSync(DB_PATH)) fs.unlinkSync(DB_PATH);

const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario TEXT UNIQUE NOT NULL,
    nome TEXT NOT NULL,
    email TEXT NOT NULL,
    telefone TEXT,
    senha_hash TEXT NOT NULL,
    perfil TEXT NOT NULL DEFAULT 'cliente',
    criado_em TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    descricao TEXT NOT NULL,
    preco REAL NOT NULL,
    imagem TEXT NOT NULL,
    ativo INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE avaliacoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    produto_id INTEGER NOT NULL REFERENCES produtos(id),
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
    nota INTEGER NOT NULL,
    texto TEXT NOT NULL,
    criado_em TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
    total REAL NOT NULL,
    status TEXT NOT NULL,
    criado_em TEXT NOT NULL
  );

  CREATE TABLE cupons_internos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo TEXT NOT NULL,
    desconto INTEGER NOT NULL,
    observacao TEXT
  );
`);

const senhaAleatoria = () => crypto.randomBytes(24).toString('base64url');
const hash = (s) => bcrypt.hashSync(s, 10);

const insUsuario = db.prepare(
  'INSERT INTO usuarios (usuario, nome, email, telefone, senha_hash, perfil) VALUES (?, ?, ?, ?, ?, ?)'
);
insUsuario.run('admin', 'Administrador do Sistema', 'admin@techstore.local', null, hash(senhaAleatoria()), 'admin');
const moderador = insUsuario.run('moderador', 'Equipe de Moderação', 'moderacao@techstore.local', null, hash(senhaAleatoria()), 'moderador');
insUsuario.run('aluno', 'Aluno Teste', 'aluno@techstore.local', '(47) 99999-0000', hash('aluno123'), 'cliente');
insUsuario.run('mariana', 'Mariana Costa', 'mariana@email.com', '(47) 98888-1111', hash(senhaAleatoria()), 'cliente');
insUsuario.run('joao.p', 'João Pereira', 'joao.p@email.com', '(47) 97777-2222', hash(senhaAleatoria()), 'cliente');

const insProduto = db.prepare('INSERT INTO produtos (nome, descricao, preco, imagem, ativo) VALUES (?, ?, ?, ?, ?)');
[
  ['Notebook Pro 14"', 'Processador de 8 núcleos, 16 GB de RAM e SSD de 512 GB. Ideal para desenvolvimento.', 5499.9, '💻', 1],
  ['Mouse Sem Fio Ergo', 'Mouse ergonômico com 6 botões programáveis e bateria para 70 dias.', 189.9, '🖱️', 1],
  ['Teclado Mecânico TKL', 'Switches marrons, layout ABNT2 e iluminação RGB.', 429.0, '⌨️', 1],
  ['Monitor 27" 4K', 'Painel IPS, 60 Hz, ajuste de altura e USB-C com 65 W.', 2199.0, '🖥️', 1],
  ['Headset USB', 'Áudio estéreo, microfone com cancelamento de ruído.', 259.9, '🎧', 1],
  ['Webcam Full HD', '1080p a 30 fps, foco automático e tampa de privacidade.', 319.0, '📷', 1],
  ['SSD NVMe 1 TB', 'Leitura de até 3500 MB/s. Garantia de 5 anos.', 499.9, '💾', 1],
  ['Hub USB-C 7 em 1', 'HDMI 4K, leitor de cartões, 3 portas USB e carregamento PD.', 229.0, '🔌', 1],
  ['Cadeira Gamer X', 'Produto descontinuado pelo fornecedor.', 1299.0, '🪑', 0]
].forEach((p) => insProduto.run(...p));

const insAval = db.prepare('INSERT INTO avaliacoes (produto_id, usuario_id, nota, texto) VALUES (?, ?, ?, ?)');
insAval.run(1, 4, 5, 'Excelente para programar, a bateria dura o dia todo. <b>Recomendo!</b>');
insAval.run(1, 5, 4, 'Muito bom, só esquenta um pouco com <i>Docker</i> rodando.');
insAval.run(2, 4, 5, 'Confortável e a bateria dura muito.');
insAval.run(3, 5, 3, 'Bom teclado, mas o RGB é meio exagerado.');
insAval.run(4, 4, 5, 'Imagem perfeita, o USB-C ajuda muito.');

const insPedido = db.prepare('INSERT INTO pedidos (usuario_id, total, status, criado_em) VALUES (?, ?, ?, ?)');
insPedido.run(3, 619.8, 'entregue', '2026-10-02');
insPedido.run(4, 5499.9, 'entregue', '2026-10-15');
insPedido.run(5, 2628.0, 'enviado', '2026-11-20');
insPedido.run(4, 189.9, 'processando', '2026-12-01');

const insCupom = db.prepare('INSERT INTO cupons_internos (codigo, desconto, observacao) VALUES (?, ?, ?)');
insCupom.run('BLACKFRIDAY10', 10, 'Campanha encerrada');
insCupom.run('FUNCIONARIO25', 25, 'Uso exclusivo de colaboradores');
insCupom.run(flag(2), 100, 'Cupom da diretoria - NÃO DIVULGAR');

module.exports = { db, MODERADOR_ID: moderador.lastInsertRowid };
