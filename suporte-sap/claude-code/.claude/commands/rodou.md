---
description: Lê o resultado da última rodada, conclui ou prepara a próxima
argument-hint: [MG-XXXXX]
---
Leia o `CLAUDE.md` da pasta raiz. Chamado: $ARGUMENTS (se vazio, o chamado em andamento nesta conversa).

1. Chame o `investigador-mm` para ler `out\` com o `dp.ps1` e o `_log.txt`, separar fatos de hipóteses e checar resultados cortados.
2. Se a causa envolver código Z, nota ou ampliação, chame também o `analista-abap` sobre os fontes baixados.
3. Se a causa ainda não fechou: entregue a próxima rodada pronta e o comando.
4. Se fechou: mostre a cadeia de evidências em poucas linhas e pergunte se pode seguir para `/entregar`.
