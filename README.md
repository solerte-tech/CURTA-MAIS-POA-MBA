# Meus aplicativos (GitHub Pages, pasta /docs)

```
docs/                    <- o que vai ao ar (Pages: main + /docs)
  index.html             <- página inicial com a lista de apps
  curta-mais-poa/        <- app já compilado
curta-mais-poa/          <- código-fonte do app
```

## Publicar (uma vez)
Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch **main** → pasta **/docs** → Save.

Endereços:
- Lista: `https://USUARIO.github.io/REPOSITORIO/`
- App: `https://USUARIO.github.io/REPOSITORIO/curta-mais-poa/`

## Atualizar o app depois de mudar o código
```bash
cd curta-mais-poa
npm install        # só na primeira vez
npm run publicar   # compila e atualiza ../docs/curta-mais-poa
cd .. && git add . && git commit -m "Atualiza app" && git push
```

## Adicionar outro app
1. Crie a pasta `outro-app/` na raiz (mesma estrutura, com `base: './'` no vite.config.js).
2. No `package.json` dele, use `"publicar": "vite build --outDir ../docs/outro-app --emptyOutDir"`.
3. Rode `npm run publicar` nele e adicione um link em `docs/index.html`.
