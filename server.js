import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ENTRY_FILE = path.join(__dirname, 'streetwear-drop-landing.html');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.get(['/', '/index.html', '/streetwear-drop-landing.html', '/shop', '/shop.html', '/clothing-rail.html'], (_req, res) => {
  res.sendFile(ENTRY_FILE);
});

app.use((req, res) => {
  if (req.method === 'GET' && req.accepts('html')) {
    return res.sendFile(ENTRY_FILE);
  }
  res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Jazbaat server running at http://${HOST}:${PORT}`);
});
