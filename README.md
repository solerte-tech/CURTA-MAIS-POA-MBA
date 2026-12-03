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

## Voz e acessibilidade
- Microfone (🎤) em todas as telas: diga "a dois", "gastronomia", "marcar todos", "avançar", "voltar", "roteiro", "mapa", "eventos", "aumentar letra", "ler a tela", "sim" ou "não".
- A voz que fala usa as vozes pt-BR gratuitas do aparelho (no Chrome/Edge as vozes "Google"/"Natural" soam mais humanas; no iPhone, a "Luciana"). O reconhecimento de voz funciona no Chrome, Edge e Safari, e o site precisa estar em https (o GitHub Pages já está).
- A+/A− mudam o tamanho das letras; "ler a tela" (🔊) lê em voz alta; responder "Sim, quero ajuda" liga a leitura automática das telas.

## Mapa (estilo Waze) e serviços gratuitos usados
- Mapa: OpenStreetMap/CARTO (visual "Mapa") e Esri (visual "Satélite"), via Leaflet.
- Rotas a pé, carro/Uber e bike/patinete: servidores públicos routing.openstreetmap.de (se estiverem fora do ar, o app desenha uma rota aproximada em linha reta).
- Clima: Open-Meteo. Uber: abre o app pelo link m.uber.com.
- Eventos de exemplo ficam em `curta-mais-poa/src/eventos.js`: troque pelos eventos reais.

## Aba Eventos (descoberta)
- 13 categorias em formato de Stories, subcategorias e 12 filtros combináveis (Perto de mim, Hoje, Amanhã, fim de semana, Gratuitos, Pagos, Mais populares, Para famílias, Ao ar livre, Acessíveis, Favoritos).
- Cartões com favoritar, compartilhar e localização; página de detalhes com mini mapa, atrações próximas e relacionados.
- Dados: `curta-mais-poa/src/catalogo.js` (catálogo de EXEMPLO). Integrações externas e banco: veja `INTEGRACOES.md` e `supabase/schema.sql`.

## Instalar como app (Android e iPhone)
O site é um PWA: ao abrir o link no celular aparece o convite "Instale o Curta Mais Poa".
- Android (Chrome): botão "Instalar app". iPhone (Safari): Compartilhar → Adicionar à Tela de Início (o app mostra o passo a passo).
- Para publicar nas lojas (Google Play / App Store) seria preciso empacotar o PWA (ex.: PWABuilder) e ter conta de desenvolvedor paga.
- O arquivo `Curta-Mais-Poa.html` (abrir com dois cliques) não instala; use o link do GitHub Pages.

## Mapa de ruas
O mapa usa OpenStreetMap (principal) e Esri Street (reserva automática). Eles não precisam de chave de API. O CARTO Voyager foi removido porque agora exige chave.
