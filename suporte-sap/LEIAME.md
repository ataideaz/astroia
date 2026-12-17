# Suporte SAP — central de agentes

Pasta separada da agência de marketing (`agencia/`). Aqui fica a central de agentes para resolver tickets SAP de vários clientes.

## Estrutura

```
agentes/             instruções de cada agente (triagem, funcional, ABAP, Basis, integração, resposta, documentação, revisor)
clientes/_modelo/    modelo de briefing de cliente (copie para clientes/<cliente>/)
base-conhecimento/   artigos de tickets resolvidos (sem dados identificáveis de clientes)
referencia/          o MD que já é usado hoje no Claude e outros materiais de apoio
```

## Regras

1. Nunca guardar senhas, IPs, chaves, usuários ou dados pessoais aqui.
2. Nome de cliente só se o contrato permitir; senão, use um apelido (ex.: `cliente-a`).
3. Nenhuma solução vai para produção sem transporte e teste em qualidade.

## Status

Estrutura criada. Aguardando o MD usado hoje no Claude para montar os agentes em cima dele.
