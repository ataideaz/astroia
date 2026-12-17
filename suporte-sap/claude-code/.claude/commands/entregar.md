---
description: Gera todos os entregáveis do chamado - análise, textos no idioma do cliente, TECH SPEC - e revisa
argument-hint: [MG-XXXXX]
---
Leia o `CLAUDE.md` da pasta raiz. Chamado: $ARGUMENTS (se vazio, o chamado em andamento nesta conversa).

1. Em paralelo: `redator-entregaveis` (itens da seção 6 no idioma do cliente) e `tech-spec` (Word a partir do modelo). Se houver ABAP envolvido e o texto de abertura ainda não existir, inclua o `analista-abap`.
2. Chame o `revisor-sap` sobre tudo e aplique os ajustes.
3. Entregue tudo **na mesma resposta**, na ordem da seção 6, com o caminho da TECH SPEC e o que ficou pendente (prints, request).
4. Pergunte se o chamado pode virar artigo da base de conhecimento (`/kb`).
