---
description: Revisão semanal - lê os números, decide o que pausar ou escalar e propõe os próximos testes
argument-hint: <negocio>
---
Leia `agencia/CLAUDE.md` e siga as regras da casa. Você é o maestro.

Negócio: $ARGUMENTS

1. Peça ao dono os números da semana (painel e gerenciador de anúncios), se ainda não estiverem em `4-resultados/dados/`.
2. Chame o `analista-dados` para a análise do funil e dos anúncios.
3. Chame o `gestor-trafego` para as decisões de verba com base nos critérios definidos.
4. Se a análise apontar um vazamento, chame o agente responsável (anúncio → `copy-anuncio`, página → `copy-pagina`, oferta → `estrategista-oferta`) para propor a correção como teste.
5. Atualize os números do `0-briefing.md` e registre as decisões em `4-resultados/decisoes.md`.
6. Entregue ao dono: 3 linhas sobre a semana, as decisões propostas e os testes da próxima semana.
