# Lab: Servidor Web Estático com Node.js Nativo

Código base da atividade prática de **Servidores Web com Node.js Nativo** (`node:http`, `node:fs/promises` e `node:path`), utilizando ES Modules (`server.mjs`) sem frameworks, bibliotecas de terceiros ou `package.json`.

## 🎯 Objetivo

Colocar no ar a aplicação estática **TechConf 2026** (localizada na pasta `public/`) completando a implementação do arquivo `server.mjs`, garantindo:

- Entrega correta de arquivos estáticos (HTML, CSS e JavaScript) com seus respectivos **MIME types**.
- Leitura assíncrona de arquivos (não bloqueante para o *Event Loop*).
- Tratamento adequado de erros (`404` com página customizada e `500` para falhas internas).
- Proteção efetiva contra ataques de **Path Traversal** (`403 Forbidden`).

---

## 📋 Pré-requisitos

- **Node.js** versão `20.11+` (ou LTS mais recente) — necessário para suporte nativo a `import.meta.dirname` e `--watch`.
- Verifique sua versão no terminal:
  ```bash
  node -v
  ```

---

## 📁 Estrutura do Repositório

```text
lab-servidor-web-estatico/
├── public/
│   ├── css/
│   │   └── style.css       # Folha de estilos da página
│   ├── js/
│   │   └── app.js          # Script interativo do contador
│   ├── index.html          # Página inicial (TechConf 2026)
│   └── 404.html            # Página customizada de erro 404
├── server.mjs              # Código base do servidor com os blocos TODO
└── README.md
```

---

## 🚀 Como Executar

1. Clone ou baixe este repositório:
   ```bash
   git clone https://github.com/Desenvolvimento-Web-IFF/lab-servidor-web-estatico.git
   cd lab-servidor-web-estatico
   ```

2. Inicie o servidor diretamente com o Node.js (sem `npm install`):
   ```bash
   node server.mjs
   ```
   > **Dica:** Para reiniciar o servidor automaticamente a cada alteração salva em `server.mjs`, utilize:
   > ```bash
   > node --watch server.mjs
   > ```

3. Acesse no navegador: [http://localhost:3000](http://localhost:3000)

---

## 🛠️ O que Implementar (`server.mjs`)

Abra o arquivo `server.mjs` e complete os **6 blocos `TODO`** indicados nos comentários:

1. **`TODO 1` — Rota raiz:** Mapear `/` para `/index.html`, mantendo o próprio `pathname` para os demais arquivos.
2. **`TODO 2` — Resolução de caminho:** Resolver o caminho absoluto do arquivo dentro de `PUBLIC_DIR` usando `path.resolve()`.
3. **`TODO 3` — Segurança (Path Traversal):** Validar se `filePath` começa com `PUBLIC_DIR`. Caso contrário, responder com status `403` (`Acesso negado`).
4. **`TODO 4` — MIME Types:** Extrair a extensão com `path.extname()` e buscar o `Content-Type` em `MIME_TYPES` (fallback: `application/octet-stream`).
5. **`TODO 5` — Leitura assíncrona e resposta:** Ler o arquivo com `await fs.readFile(filePath)` e responder com status `200` e o cabeçalho `Content-Type`.
6. **`TODO 6` — Página 404 customizada:** No bloco `catch`, quando `err.code === 'ENOENT'`, ler `public/404.html` e responder com status `404` e `Content-Type: text/html; charset=utf-8`.

---

## ✅ Checklist de Validação

Antes de entregar a atividade, valide todos os cenários abaixo:

- [ ] **Página inicial (`/`):** Carrega estilizada com fundo escuro e o botão **"Confirmar Presença"** incrementa o contador.
- [ ] **MIME Types (DevTools > aba Network):**
  - `/` → `200` (`text/html; charset=utf-8`)
  - `style.css` → `200` (`text/css; charset=utf-8`)
  - `app.js` → `200` (`application/javascript; charset=utf-8`)
- [ ] **Página 404:** Acessar `/pagina-que-nao-existe` exibe `404.html` estilizada com status HTTP `404`.
- [ ] **Query Strings:** Acessar `http://localhost:3000/css/style.css?v=2` carrega o CSS normalmente com status `200`.
- [ ] **Proteção contra Path Traversal:** Executar no terminal:
  ```bash
  curl -i --path-as-is http://localhost:3000/../server.mjs
  ```
  Deve retornar status **`403`** (ou `404`), **nunca** exibindo o código-fonte do servidor.

---

## 📦 Entrega

Siga as instruções da atividade no **Google Classroom**, copiando o projeto finalizado (`server.mjs` e pasta `public/`) para a pasta `labs/labXX/` do seu repositório pessoal da disciplina.
