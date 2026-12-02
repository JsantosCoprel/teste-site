# Coprel: proposta do novo site

Protótipo navegável da proposta de redesign do **coprel.com.br** (dezembro de 2026).

- 5 menus organizados por necessidade: Serviços, Nossas empresas, A Cooperativa, Comunidade e Notícias
- Todas as páginas do mapa atual com **de-para das URLs** (`/mapa-do-site`), base para os redirecionamentos 301
- Página **/proposta** com o diagnóstico, a nova arquitetura e a matriz de conformidade (REN ANEEL 1.000/2021, LBI art. 63 e LGPD)
- Formulários de nova ligação (PF/PJ), geração distribuída, ouvidoria, fale conosco, patrocínio, fornecedores, denúncia e leitura (somente front-end)
- Identidade visual do site atual: Space Grotesk, índigo #1B1464 e limão #C5E505, logo e cabeçalho no mesmo padrão
- Conteúdo real de cada página do coprel.com.br (textos, tabelas, documentos e imagens apontando para o site atual)
- Itens entre `[colchetes]` e blocos "a migrar" ainda precisam ser preenchidos

## Rodar

```bash
npm install
npm run dev
```

## Onde editar

- `src/data/site.ts`: todas as páginas, textos, URLs antigas e notas de conformidade
- `src/components/Forms.tsx`: campos dos formulários
- `src/styles.css`: cores, tipografia e espaçamentos

Deploy: Vercel (Vite), com `vercel.json` para as rotas do React Router.
