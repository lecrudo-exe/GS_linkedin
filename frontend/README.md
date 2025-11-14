# Rede Conexoes do Futuro

Primeiro rascunho da SPA pedida na Global Solution 2025. Esta etapa entrega somente a base com Vite, React, Tailwind e um pequeno conjunto de perfis mockados para navegar nos proximos commits.

## Tecnologias
- Vite + React + TypeScript
- Tailwind CSS com dark mode por classe
- Dados estaticos em `src/dados/perfis.ts`

## Requisitos locais
- Node.js 18+ (recomendado 20+)

## Como rodar
1. `cd frontend`
2. `npm install`
3. `npm run dev` e abrir o link mostrado (http://localhost:5173 por padrao)
4. Opcional: `npm run build` para checar a versao de producao

## Estrutura atual
- `src/main.tsx` + `src/index.css`: bootstrap da aplicacao e estilos globais.
- `src/App.tsx`: cabecalho simples, cards iniciais, botao de modo escuro e botoes de acao com `alert`.
- `src/dados/perfis.ts`: lista reduzida que serve de exemplo para chegar aos 60 perfis exigidos.
- `src/tipos/perfil.ts`: tipagem para manter o JSON organizado.

## Ideias para os proximos commits
1. Aumentar `perfis.ts` ate o minimo de 60 registros e mover para um JSON dedicado.
2. Criar filtros (area, cidade, tecnologia) e modal completo conforme briefing.
3. Ajustar o design responsivo, adicionar animacoes e fontes proprias.
4. Preparar deploy (Vercel/Netlify) e atualizar links de entrega.

## Links
- Deploy: adicionar quando estiver publicado.
- Repositorio: adicionar quando o git estiver configurado.

## Integrantes
- Nome 1 - RM XXXXXXX
- Nome 2 - RM XXXXXXX
- Nome 3 - RM XXXXXXX

Atualize os nomes e RMs antes da entrega final.
