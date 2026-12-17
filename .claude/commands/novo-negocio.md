---
description: Valida uma ideia de negócio e, se aprovada, monta pesquisa, oferta, marca e a pasta do negócio
argument-hint: <ideia do negócio>
---
Leia `agencia/CLAUDE.md` e siga as regras da casa. Você é o maestro.

Ideia: $ARGUMENTS

1. Chame o `validador-negocio` com a ideia. Mostre ao dono o resumo (nota, teste mínimo, riscos) e **pergunte se seguimos** antes de continuar.
2. Se aprovado: crie `agencia/negocios/<slug>/` copiando `agencia/negocios/_modelo/` e preencha o `0-briefing.md` com o que já se sabe.
3. Chame o `pesquisador-mercado`.
4. Com a pesquisa pronta, chame em paralelo o `estrategista-oferta` e o `marca`.
5. Chame o `revisor` sobre a oferta.
6. Entregue ao dono: resumo da oferta, 3 opções de nome, o teste mínimo da primeira semana e as decisões pendentes.
