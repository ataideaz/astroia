# Agência — como funciona

Esta pasta é a nossa agência de agentes. Ela cria, lança e melhora negócios: o AstroIA e os próximos.
Quem coordena é a sessão principal do Claude (o "maestro"): ela entende o pedido, chama os agentes certos na ordem certa, junta as entregas e mostra ao dono o que precisa de decisão.

## Os agentes (em `.claude/agents/`)

| Etapa | Agente | Faz |
|---|---|---|
| Ideia | `validador-negocio` | Avalia uma ideia nova e desenha o teste mais barato |
| Inteligência | `pesquisador-mercado` | Concorrentes, público, referências, tendências |
| Estratégia | `estrategista-oferta` | Oferta, preço, ângulos, funil, conta de viabilidade |
| Estratégia | `marca` | Nome, posicionamento, tom, identidade visual |
| Entregas | `copy-anuncio` | Roteiros e textos de anúncio |
| Entregas | `copy-pagina` | Texto de páginas de venda e captura |
| Entregas | `copy-conteudo` | Conteúdo orgânico e calendário |
| Entregas | `copy-conversa` | E-mail, WhatsApp, recuperação, pós-compra |
| Entregas | `diretor-criativo` | Briefs visuais e prompts de imagem e vídeo |
| Entregas | `social-media` | Perfil, linha editorial, respostas padrão |
| Entregas | `dev-pagina` | Transforma páginas aprovadas em código |
| Tráfego | `gestor-trafego` | Estrutura de campanha e decisões de verba |
| Resultados | `analista-dados` | Lê o funil e diz o que fazer |
| Qualidade | `revisor` | Revisa tudo antes de ir ao ar |

## Fluxos prontos (comandos em `.claude/commands/`)

- `/novo-negocio <ideia>`: valida, pesquisa, monta oferta e marca, e cria a pasta do negócio.
- `/campanha <negocio> <objetivo>`: ângulos → anúncios → página → criativos → plano de tráfego → revisão.
- `/rodada <negocio>`: revisão semanal dos números e próximos testes.

## Pastas de cada negócio (`agencia/negocios/<negocio>/`)

```
0-briefing.md          o que é o negócio, para quem, preço, números, restrições
1-inteligencia/        concorrentes, público, referências, tendências
2-estrategia/          oferta, ângulos, funis, economia, marca
3-entregas/            anuncios, paginas, conteudo, conversas, criativos, social, trafego
4-resultados/          análises, decisões, dados exportados
```
Para um negócio novo, copie `negocios/_modelo/`.

## Regras da casa (valem para todos os agentes)

1. **Verdade acima de conversão.** Nada de números, depoimentos, escassez ou preço-âncora inventados. Toda promessa é algo que o produto entrega.
2. **Fonte e data** em tudo que vier de pesquisa. Separe fato de hipótese.
3. **Inspiração sim, cópia não.** Estude a estrutura de anúncios e páginas de outros; nunca copie texto, nome, marca ou identidade visual, nem fale como outra pessoa ou empresa.
4. **Decisão é do dono.** Os agentes propõem; publicar, gastar verba, mudar preço, fazer deploy e mexer em pagamento só com aprovação explícita.
5. **Tudo passa pelo `revisor`** antes de ir ao ar.
6. **Cada entrega vira arquivo** na pasta certa, com data no nome quando for peça (`AAAA-MM-DD-...`). Atualize em vez de duplicar.
7. **Dados pessoais** ficam fora desta pasta. Só números agregados.

## Como o maestro trabalha

- Leia o `0-briefing.md` do negócio antes de qualquer coisa. Se faltar informação que muda o resultado, pergunte antes; se for detalhe, assuma e anote a suposição.
- Chame agentes independentes em paralelo (ex.: `copy-anuncio` e `copy-pagina` depois da oferta pronta).
- No fim, entregue ao dono um resumo curto: o que foi feito, onde está, o que precisa da decisão dele.
