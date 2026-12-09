# SESTRD v2 — casca React/Vite no padrão gov.br

Migração **gradual**: a regra de negócio continua no `index.html` da raiz (o app atual).
O `/v2` reaproveita esse mesmo arquivo e troca a "casca":

| Parte | Onde está |
|---|---|
| Login, cabeçalho, menu, Painel, Lista de ROIs/AROs | React — `src/` |
| Detalhe, notificação, despacho SEI, RO, IdME, mapa, relatórios, arquivo, log, usuários, modais | app atual, extraído por `scripts/gerar-legado.mjs` para `public/legado/` e mostrado dentro da casca com o CSS gov.br (`public/legado/legado-govbr.css`) |

- `src/ponte.js` liga as duas partes: redireciona `showView('dashboard'|'rois')` para as telas React e avisa a casca quando os dados mudam.
- `src/regras.js` tem as regras das telas novas (funções puras, testadas em `regras.test.js`). A cor/semáforo vem do `getColor` do app atual — não há duas regras.
- Mudou algo no `index.html` da raiz? O `/v2` pega sozinho no próximo build.

## Comandos
```
npm ci
npm run dev      # gera o legado e abre em http://localhost:5173
npm test         # testes das regras
npm run build    # gera dist/ (o GitHub Actions faz isso a cada envio ao main)
```

## Próximas telas a migrar para React
Detalhe da ROI → Notificação → Relatórios e Análises → IdME/Mapa → RO → Usuários.
Ao migrar uma tela: criar o componente, tratar a view em `ponte.js` (como `dashboard`/`rois`) e escrever o teste das regras.
