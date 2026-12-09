// Simula um moderador da loja: quando uma avaliação é denunciada,
// ele abre a página do produto no navegador, já logado, e lê as avaliações.
const express = require('express');
const puppeteer = require('puppeteer-core');

const PORT = 3001;
const CHROMIUM = process.env.CHROMIUM_PATH || '/usr/bin/chromium';
const TEMPO_LEITURA_MS = 5000;

const app = express();
app.use(express.json());

const fila = [];
let processando = false;

async function visitar({ url, token }) {
  const { hostname } = new URL(url);
  const browser = await puppeteer.launch({
    executablePath: CHROMIUM,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  });
  try {
    const page = await browser.newPage();
    await page.setCookie({ name: 'token', value: token, domain: hostname, path: '/', httpOnly: false });
    console.log(`[moderador] revisando ${url}`);
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });
    await new Promise((r) => setTimeout(r, TEMPO_LEITURA_MS));
    console.log('[moderador] revisão concluída');
  } catch (e) {
    console.error('[moderador] erro na revisão:', e.message);
  } finally {
    await browser.close();
  }
}

async function processarFila() {
  if (processando) return;
  processando = true;
  while (fila.length) {
    await visitar(fila.shift());
  }
  processando = false;
}

app.post('/visitar', (req, res) => {
  const { url, token } = req.body || {};
  if (!url || !token) return res.status(400).json({ erro: 'url e token são obrigatórios' });
  if (fila.length >= 5) return res.status(429).json({ erro: 'Fila de moderação cheia' });
  fila.push({ url, token });
  processarFila();
  res.json({ mensagem: 'Na fila de moderação' });
});

app.listen(PORT, () => console.log(`[moderador] aguardando denúncias na porta ${PORT}`));
