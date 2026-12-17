---
description: Começa um chamado - cria a pasta, faz a triagem e prepara a rodada 1 com o comando pronto
argument-hint: MG-XXXXX [cliente/ambiente]
---
Leia o `CLAUDE.md` da pasta raiz. Chamado: $ARGUMENTS

1. Crie a pasta `MG-XXXXX\` (com `out\`) se não existir. Se o texto do chamado não estiver na pasta nem na conversa, peça ao Ataide para colar o texto e salvar prints e anexos lá (ou abra o Jira pelo Chrome, se a integração estiver ativa).
2. Chame o `triagem-chamado`. Confirme com o Ataide o cliente, o ambiente e o perfil antes da primeira consulta.
3. Chame o `investigador-mm` para montar a rodada 1 (`rodada1.txt` + `q_*.sql`).
4. Entregue: resumo, hipóteses e o comando pronto do PowerShell (com o `cd`). Termine pedindo para ele escrever "rodou" (ou usar `/rodou`).
