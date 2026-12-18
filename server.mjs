import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = 3000;
// Diretório público onde os arquivos estáticos estão localizados
const PUBLIC_DIR = path.resolve(import.meta.dirname, 'public');

// Mapeamento de extensões para MIME types
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
  try {
    // 1. Extrair o caminho da URL (ignorando query strings, ex: /css/style.css?v=2)
    const { pathname } = new URL(req.url, `http://${req.headers.host}`);

    // TODO 1: Se o pathname for '/', mapear para '/index.html'.
    // Caso contrário, usar o próprio pathname.
    const requestedPath = pathname === '/' ? '/index.html' : pathname;

    // TODO 2: Resolver o caminho absoluto do arquivo dentro de PUBLIC_DIR.
    // Dica: use path.resolve(PUBLIC_DIR, `.${requestedPath}`)
    const filePath = ''; // <-- substitua esta linha

    // TODO 3 (Segurança - Path Traversal):
    // Verifique se filePath começa com PUBLIC_DIR (dica: filePath.startsWith(PUBLIC_DIR)).
    // Se não começar, responda com status 403 ('Acesso negado') e encerre com return.


    // TODO 4: Identifique a extensão do arquivo com path.extname(filePath)
    // e busque o MIME type correspondente em MIME_TYPES (fallback: 'application/octet-stream').
    const contentType = 'application/octet-stream'; // <-- ajuste esta linha

    // TODO 5: Leia o arquivo de forma assíncrona com await fs.readFile(filePath)
    // e envie a resposta com status 200 e o cabeçalho Content-Type adequado.


  } catch (err) {
    // TODO 6: Se err.code === 'ENOENT' (arquivo não encontrado):
    // Leia 'public/404.html' e envie com status 404 e Content-Type 'text/html; charset=utf-8'.
    // Dica: envolva em um try/catch secundário ou retorne texto simples caso o 404.html falhe.
    if (err.code === 'ENOENT') {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 - Recurso não encontrado.');
    }

    // Erro interno inesperado
    console.error('Erro no servidor:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('500 - Erro interno no servidor.');
  }
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
