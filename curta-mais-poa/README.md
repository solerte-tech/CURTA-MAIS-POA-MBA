# Curta Mais Poa

App de turismo em Porto Alegre (React + Vite + Tailwind).
Fluxo: Splash → SelecaoPerfil → SelecaoPreferencias → Resumo.

## Rodar no computador (precisa do Node.js 18+)
```bash
npm install
npm run dev
```
Abra o endereço mostrado no terminal (normalmente http://localhost:5173).
O `index.html` da raiz NÃO abre com dois cliques: ele só funciona pelo Vite.

## Publicar no GitHub Pages (automático)
1. Envie todos os arquivos (inclusive a pasta oculta `.github`) para a branch `main`.
2. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Aba **Actions**: aguarde o fluxo "Publicar no GitHub Pages" ficar verde (~1 min).
4. O site fica em `https://SEU_USUARIO.github.io/NOME_DO_REPOSITORIO/`.

## Sem instalar nada
Abra `versao-standalone.html` com dois cliques (arquivo único, funciona offline).
