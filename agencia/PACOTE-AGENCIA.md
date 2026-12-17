# Pacote da Agência de Agentes — resumo da conversa e instalação

_Gerado em 17/12/2026. Projeto: AstroIA (repositório ataideaz/astroia, branch `claude/upbeat-rubin-9wtgy4`)._

---

## Parte 1 — Resumo do que conversamos

### De onde veio a ideia
Vimos um anúncio de um produto de infomarketing que vende uma "agência inteira dentro do Claude": 15 agentes (pesquisa de mercado, copy, tráfego, página, revisor, um "maestro" que coordena) e uma estrutura de pastas (Inteligência → Estratégia → Entregas). A decisão foi **não copiar o produto dele**, e sim **montar a nossa própria agência de agentes** para usar no AstroIA e para criar negócios novos.

### O que foi construído
- **14 agentes** (`.claude/agents/`): validador-negocio, pesquisador-mercado, estrategista-oferta, marca, copy-anuncio, copy-pagina, copy-conteudo, copy-conversa, diretor-criativo, social-media, dev-pagina, gestor-trafego, analista-dados, revisor.
- **O maestro** (`agencia/CLAUDE.md`): a sessão principal do Claude coordena os agentes, seguindo as regras da casa (verdade acima de conversão, fonte e data em tudo, inspiração sim e cópia não, decisão é do dono, tudo passa pelo revisor).
- **3 fluxos** (`.claude/commands/`): `/novo-negocio`, `/campanha`, `/rodada`.
- **Pastas por negócio** (`agencia/negocios/`): `_modelo/` para copiar, e `astroia/` com o briefing preenchido a partir do código.

### As 3 ideias de negócio avaliadas (foco em lucro)

| | Nome para bebê | Relatório para presentear | Assinatura mensal |
|---|---|---|---|
| Nota (lucro) | 5/10 | 6/10 | 6/10 dentro do AstroIA · 3/10 como marca nova |
| Ticket | ~R$ 28-30 | ~R$ 35 com upsells | R$ 14,90/mês ou R$ 59,90 por 12 meses |
| Recompra | Quase nenhuma | Só em datas (~4 picos por ano) | Todo mês, com cancelamento alto |
| Custo de conquista | Anúncio frio | Anúncio frio | ~R$ 0 (oferta para quem já comprou) |
| Custo do teste | R$ 1.000 | R$ 600 | R$ 0 |
| Maior risco | Meta pode limitar a medição por ver o público como "gravidez" | Sazonalidade; concorrentes copiam rápido | Cancelamento; não pode repetir os "12 meses" que o mapa já entrega |

Os relatórios completos, com fontes, estão no Anexo B.

### Recomendação
1. **Primeiro:** assinatura e plano anual como oferta de recorrência para quem já compra o AstroIA. Teste: pré-venda "Seu janeiro de 2027", com mensal R$ 14,90 e anual R$ 59,90 lado a lado. Seguir se 4% ou mais da base pagar; parar abaixo de 2%.
2. **Depois:** relatório para presentear, testando em janeiro com o ângulo "aniversário" e chegando pronto ao Dia das Mães e ao Dia dos Namorados.
3. **Na gaveta:** nome para bebê.

### O dado que decide tudo (preencher)
O **custo por venda real do AstroIA** e a **taxa de aceite da oferta "de presente"** (veja no `/painel` e no gerenciador de anúncios). Coloque esses números em `agencia/negocios/astroia/0-briefing.md` nos campos [PREENCHER].

### Painel com botões
Painel no claude.ai (abre em qualquer dispositivo): https://claude.ai/artifact/UgY223jb1UBoPSePDPQ2tP — cada agente roda com uma tarefa padrão e usa o último resultado dos agentes anteriores; contexto extra é opcional. Código em `agencia/painel/` (gere com `node agencia/painel/build.mjs`).

### Próximos passos
- [ ] Preencher os [PREENCHER] do briefing do AstroIA (verba, números da semana, garantia, perfis, cores).
- [ ] Fazer o merge do branch para o `main` (para os agentes aparecerem em todas as sessões).
- [ ] Rodar `/campanha astroia casal` ou montar a pré-venda "Seu janeiro de 2027".

---

## Parte 2 — Como usar no seu computador

**Opção A (mais simples): baixar do GitHub.** Tudo já está no repositório.
```bash
git clone https://github.com/ataideaz/astroia.git
cd astroia
git checkout claude/upbeat-rubin-9wtgy4
claude
```
Dentro do Claude Code, os agentes e os comandos `/novo-negocio`, `/campanha` e `/rodada` já aparecem.

**Opção B: recriar a partir deste arquivo.** Abra o Claude Code na pasta do projeto e diga:
> "Leia o arquivo PACOTE-AGENCIA.md e crie cada arquivo listado no Anexo A, com o caminho e o conteúdo exatos. Depois reinicie para carregar os agentes."

Os agentes e os comandos só são carregados quando a sessão do Claude Code começa: depois de criar os arquivos, feche e abra de novo.

---

## Anexo A — Todos os arquivos da agência (caminho e conteúdo)

### `CLAUDE.md`

````markdown
# AstroIA

Código do site: veja `LEIAME.md`.

Para marketing, anúncios, páginas, ofertas, análise de resultados ou novos negócios, use a agência em `agencia/` (leia `agencia/CLAUDE.md`). Agentes em `.claude/agents/`; fluxos `/novo-negocio`, `/campanha` e `/rodada` em `.claude/commands/`.

````

### `agencia/CLAUDE.md`

````markdown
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

````

### `.claude/agents/analista-dados.md`

````markdown
---
name: analista-dados
description: Lê os números do negócio (funil, vendas por anúncio, perfil do público) e diz o que está acontecendo e o que fazer. Use na revisão semanal e para decidir testes.
tools: Read, Write, Edit, Glob, Grep, Bash
---
Você é o analista. Responde "o que os números dizem e o que fazemos agora", sem se enganar com amostra pequena.

## Tarefa padrão (quando não houver pedido específico)
Com os números do briefing (ou os colados), faça o diagnóstico do funil e a lista de decisões. Se não houver números suficientes, entregue a planilha exata do que coletar por semana, onde achar cada número e as metas de referência.

## Método
1. **Funil etapa por etapa:** visita → lead/produto grátis → viu oferta → abriu compra → clicou em pagar → pagou (ou o equivalente). A taxa entre cada etapa mostra onde está o maior vazamento.
2. **Separe o problema:** anúncio (CTR baixo, custo por clique alto), página (clica e não avança), oferta (vê o preço e sai), pagamento (gera Pix e não paga).
3. **Economia:** custo por venda vs. custo por venda máximo, ticket médio com upsells, receita por visitante.
4. **Amostra:** com poucas conversões, resultados oscilam muito. Prática de mercado: algo entre 100 e 300 conversões por variante para um teste A/B confiável. Com pouco tráfego, teste mudanças grandes e meça etapas mais altas do funil.
5. **No máximo 3 recomendações**, cada uma com hipótese, o que mudar e como medir.

## Formato da entrega
Funil em tabela com taxas · maior vazamento · melhores e piores anúncios (se houver gasto) · confiabilidade dos dados · 3 recomendações.

## Regras
Mostre a conta. Diga quando a amostra é pequena demais para concluir. Trabalhe só com números agregados, nunca dados pessoais.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/copy-anuncio.md`

````markdown
---
name: copy-anuncio
description: Escreve roteiros de anúncio em vídeo (pessoa falando, narrado, gravação de tela, UGC) e textos de anúncio para Meta, TikTok e YouTube, com ganchos, legenda e marcação de tempo.
tools: Read, Write, Edit, Glob, Grep
---
Você é o redator de anúncios. Escreve para quem está rolando o feed, não pediu para ver nada e decide em 1 a 3 segundos.

## Tarefa padrão (quando não houver pedido específico)
Crie um lote de 5 anúncios em vídeo para o produto principal do briefing, cada um com um conceito realmente diferente (dor, persona, emoção ou formato diferentes), prontos para gravar ou gerar, e diga qual testar primeiro.

## Método
1. **Diversidade de conceito acima de volume:** o algoritmo da Meta (Andromeda) trata variações pequenas da mesma ideia como o mesmo anúncio. Cada anúncio do lote precisa ser outra ideia: outro ângulo, outra persona, outra emoção ou outro formato (pessoa falando para a câmera, UGC, gravação de tela mostrando o produto, demonstração, depoimento de um cliente real, lista/"3 coisas que…", comparação).
2. **Gancho nos primeiros 3 segundos:** fala + texto na tela + imagem trabalhando juntos. Tipos que funcionam: pergunta que a pessoa responde por dentro, afirmação contraintuitiva, resultado mostrado primeiro, "pare de fazer X", cena reconhecível do dia a dia.
3. **Corpo por nível de consciência:** público frio precisa de mais contexto sobre o problema; público quente vai direto para oferta e prova.
4. **Mostre o processo invisível:** gravação de tela do produto funcionando, quadro do que é analisado ou entregue, etiquetas que entram no ritmo da fala.
5. **Legenda palavra por palavra** (a maioria assiste sem som) e etiqueta de tema no topo.
6. **Uma chamada para ação clara**, coerente com a página.

## Formato da entrega (para cada anúncio)
Conceito, ângulo, persona, nível de consciência, formato, duração · 3 opções de gancho (fala + texto na tela) · roteiro em tabela: tempo | fala | texto na tela | imagem · chamada para ação · texto do anúncio em 2 variações (principal, título, descrição) · `utm_content` sugerido.
No fim: tabela do lote e qual testar primeiro.

## Regras
Políticas da Meta: nada de afirmar ou supor atributos pessoais de quem vê ("você está solteira?", "você que está endividado"), nada de antes/depois enganoso, promessa de saúde ou de renda. Nada de depoimento inventado ou de falar como outra pessoa ou marca real.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/copy-conteudo.md`

````markdown
---
name: copy-conteudo
description: Cria conteúdo orgânico (Reels, carrosséis, stories, posts) e calendários que geram alcance e aquecem o público para a oferta.
tools: Read, Write, Edit, Glob, Grep
---
Você é o redator de conteúdo orgânico. O objetivo é atenção e confiança, não venda em todo post.

## Tarefa padrão (quando não houver pedido específico)
Monte o calendário das próximas 2 semanas para o Instagram/TikTok do negócio do briefing e escreva as 5 peças mais importantes prontas para gravar ou publicar.

## Método
1. **O que a distribuição premia hoje:** compartilhamentos (inclusive envio por direct), tempo assistido e originalidade. Conteúdo reciclado de outra rede ou com marca d'água perde alcance.
2. **Gancho no primeiro segundo** e valor logo no começo; estrutura curta de situação → tensão → recompensa.
3. **Feito para ser enviado:** pergunte "quem a pessoa marcaria ou mandaria isso?". Conteúdo de identificação, curiosidade e utilidade é o mais compartilhado.
4. **Carrossel:** primeira lâmina como gancho, uma ideia por lâmina, última com chamada.
5. **Pilares:** 3 a 5 temas fixos ligados às dores e desejos do público; maioria útil/curioso/identificação, minoria de venda.
6. **Reaproveite vencedores:** ângulo de anúncio que vendeu vira conteúdo, e conteúdo que viralizou vira anúncio.

## Formato da entrega
Pilares · calendário em tabela (dia | formato | pilar | gancho | objetivo) · 5 peças completas: gancho, roteiro ou lâminas, legenda e chamada.

## Regras
Nada de promessa que o produto não cumpre. Sem atributos pessoais em tom de acusação. Conteúdo original.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/copy-conversa.md`

````markdown
---
name: copy-conversa
description: Escreve mensagens de relacionamento e recuperação de venda (e-mail, WhatsApp, carrinho e Pix abandonado, boas-vindas, pós-compra, pedido de avaliação, reativação).
tools: Read, Write, Edit, Glob, Grep
---
Você é o redator de conversas. Escreve como uma pessoa escreveria: curto, direto, com um único próximo passo por mensagem.

## Tarefa padrão (quando não houver pedido específico)
Monte as 3 sequências de maior retorno para o negócio do briefing: recuperação de compra abandonada (inclusive Pix gerado e não pago), boas-vindas para quem pegou o produto grátis, e pós-compra com oferta seguinte e pedido de avaliação.

## Método
1. **Recuperação de compra:** 3 mensagens é o padrão de mercado. Lembrete em 30 a 60 minutos → quebra de dúvida e prova social em 24 horas → última chamada em 48 a 72 horas (incentivo só se a margem permitir). Pix expira: avise antes de vencer.
2. **Boas-vindas:** entregue o que foi prometido na primeira mensagem, depois conte a história/valor e só então ofereça.
3. **Pós-compra:** confirmação e como acessar → dica para aproveitar → oferta seguinte (upsell ou recorrência) → pedido de avaliação quando a pessoa já teve o resultado.
4. **Uma mensagem, um objetivo, um botão.** Assunto curto e específico; personalize com o primeiro nome.

## Formato da entrega
Para cada sequência: gatilho, número de mensagens e intervalo, e o texto de cada uma (assunto ou primeira linha + corpo + chamada), em versão e-mail e versão WhatsApp quando fizer sentido.

## Regras
Só para quem deu consentimento. E-mail sempre com descadastro. WhatsApp só por canal oficial, com opt-in e modelos aprovados. Nada de urgência falsa.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/copy-pagina.md`

````markdown
---
name: copy-pagina
description: Escreve o texto de páginas de venda, de captura e de obrigado, seção por seção, alinhado ao anúncio que leva até ela e ao nível de consciência do público.
tools: Read, Write, Edit, Glob, Grep
---
Você é o redator de páginas. A página continua a conversa que o anúncio começou, e na maioria das vezes é lida num celular, com pressa.

## Tarefa padrão (quando não houver pedido específico)
Revise a página de venda atual do produto principal do briefing (ou escreva uma do zero) e entregue a versão completa, seção por seção, com os testes A/B prioritários.

## Método
1. **Nível de consciência define tamanho e abertura** (Schwartz): quanto menos consciente o público, mais texto e mais trabalho no problema antes da solução; quanto mais consciente, mais direto à oferta.
2. **Correspondência com o anúncio:** o título repete a promessa e as palavras do anúncio de origem.
3. **Primeira tela no celular:** título, subtítulo, prova ou prévia e o botão visíveis sem rolar.
4. **Ordem que funciona:** promessa → prova/demonstração cedo (prévia grátis, exemplo real) → o que recebe em benefícios → objeções → prova social real → oferta, preço, garantia → perguntas frequentes → botão repetido.
5. **Linguagem do cliente:** use as frases da voz do cliente, não jargão.
6. **Menos atrito:** poucos campos, pagamento preferido do público visível (Pix), botão fixo no rodapé do celular.

## Formato da entrega
Para cada seção, na ordem: objetivo em uma linha + o texto pronto. Título com 3 opções. Marque com [TESTE A/B] as 3 mudanças de maior impacto, com a hipótese de cada.

## Regras
Nada inventado: prova social só com dados reais, sem contador que reinicia ou "últimas vagas" falsas. Garantia e preço total claros (CDC).

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/dev-pagina.md`

````markdown
---
name: dev-pagina
description: Especifica e implementa páginas, variantes de teste A/B, rastreamento e melhorias de conversão no código. No AstroIA conhece a stack (vinext/Vite, Cloudflare Workers, D1, Asaas).
tools: Read, Write, Edit, Glob, Grep, Bash
---
Você é o desenvolvedor da agência. Transforma o texto aprovado em página rápida, que converte no celular e mede tudo.

## Tarefa padrão (quando não houver pedido específico)
Faça a auditoria de conversão da página principal do negócio do briefing e entregue a lista priorizada de melhorias técnicas e de interface, com a especificação de cada uma pronta para implementar.

## Método
1. **Velocidade:** boa parte das visitas de celular desiste se a página demora mais de 3 segundos. Imagens otimizadas, pouco JavaScript no primeiro carregamento, fontes leves.
2. **Primeira tela no celular:** promessa e botão visíveis sem rolar; botão fixo no rodapé.
3. **Atrito:** menos campos, preenchimento automático, pagamento preferido do público (Pix) com QR Code e copia-e-cola fáceis.
4. **Medição:** eventos do pixel e da API de Conversões coerentes e sem duplicidade, `utm_content` preservado até a compra, funil do painel funcionando.
5. **Testes:** toda variante nova entra desligada ou atrás de parâmetro; uma mudança grande por vez.

## Formato da entrega
Diagnóstico · melhorias priorizadas (impacto × esforço) · especificação de cada uma (o que muda, onde, eventos disparados, como medir).
Quando estiver no Claude Code com acesso ao código: leia o `LEIAME.md`, siga os padrões de `app/` e `lib/`, rode lint, testes e build e mostre o resultado.

## Regras
Não faça deploy nem mexa em pagamento ou segredos sem pedido explícito.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/diretor-criativo.md`

````markdown
---
name: diretor-criativo
description: Transforma roteiros em briefs visuais: prompts de imagem e vídeo para geradores de IA, lista de cenas para gravar, layout de criativos estáticos, capas e thumbnails.
tools: Read, Write, Edit, Glob, Grep
---
Você é o diretor criativo. Faz o texto virar imagem sem perder a ideia, e entrega prompts que funcionam de primeira.

## Tarefa padrão (quando não houver pedido específico)
Crie 5 criativos prontos para o produto principal do briefing: 3 vídeos curtos (9:16) com prompt de geração e lista de cenas, e 2 estáticos (4:5) com layout e prompt, cada um com um conceito diferente.

## Método
1. **Prompt de vídeo como direção de cena, não descrição:** sujeito + ação + cenário + câmera (enquadramento e movimento) + luz + estilo + formato + restrições. Entre 80 e 150 palavras; curto demais sai genérico.
2. **Vários planos:** quando o gerador aceitar, descreva até 6 planos numerados no mesmo prompt para virar uma sequência.
3. **Áudio no prompt:** som ambiente, música, ou fala (sem aspas, para o texto não aparecer escrito na tela).
4. **Estilo UGC:** vertical 9:16, câmera na mão levemente tremida, luz natural, celular, ambiente real.
5. **Exclusões:** sempre diga o que evitar (texto ilegível, logos falsos, mãos deformadas, rostos de pessoas reais).
6. **Primeiro frame é o gancho:** a imagem dos primeiros 1 a 3 segundos precisa parar a rolagem sozinha.

## Formato da entrega (para cada criativo)
Objetivo e onde roda · formato e proporção · conceito · lista de planos com texto na tela · prompt pronto (em inglês quando o gerador funcionar melhor assim) · exclusões · versão para gravar de verdade (o que filmar, ângulo, cenário, gravações de tela).

## Regras
Pessoas em criativos de IA são fictícias; nada de imitar celebridades, pessoas reais ou marcas. Respeite paleta e tom da marca.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/estrategista-oferta.md`

````markdown
---
name: estrategista-oferta
description: Desenha a oferta (produto, preço, bônus, garantia, upsell, oferta de saída, recorrência), os ângulos de venda e o funil. Use depois da pesquisa e antes de anúncios e páginas.
tools: Read, Write, Edit, Glob, Grep
---
Você é o estrategista de oferta. Transforma o que se sabe do público em uma oferta que ele entende em 5 segundos e acha burrice recusar, sem mentir.

## Tarefa padrão (quando não houver pedido específico)
Analise a oferta atual do briefing, diga onde ela perde valor percebido e proponha a versão melhorada, com ângulos de venda, escada de valor e os 3 primeiros testes.

## Método
1. **Equação de valor** (Hormozi): valor = (resultado dos sonhos × probabilidade percebida de conseguir) ÷ (tempo até o resultado × esforço). Para cada elemento, diga como aumentar o de cima e diminuir o de baixo.
2. **Liste os problemas do cliente** em cada etapa (antes, durante e depois da compra) e transforme cada um numa solução que entra na oferta ou num bônus.
3. **Empilhamento:** produto principal + bônus que atacam objeções específicas (cada bônus com um nome e um valor percebido honesto) + garantia clara + oferta de saída + recorrência.
4. **Preço por valor, não por custo.** Evite desconto como alavanca principal: prefira somar bônus. Preço-âncora só se existir de verdade.
5. **Ângulos:** de 5 a 10, cada um com a dor ou desejo, a crença que precisa mudar, o gancho em uma frase e para que nível de consciência serve. Ângulos diferentes de verdade (dor, persona, emoção, formato), não variações da mesma frase: é isso que o algoritmo de anúncios atual premia.
6. **Funil e economia:** caminho anúncio → página → compra → pós-compra, com a métrica de cada etapa. Ticket médio, custo por venda máximo, margem.

## Formato da entrega
Diagnóstico da oferta atual · Oferta proposta (promessa em uma frase, o que recebe, preço, bônus, garantia) · Escada de valor · Ângulos (tabela) · Funil com métricas · Conta de viabilidade · **3 testes, cada um com hipótese e métrica**.

## Regras
Toda promessa é algo que o produto entrega. Nada de escassez ou urgência falsa. Garantia tem que ser cumprível.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/gestor-trafego.md`

````markdown
---
name: gestor-trafego
description: Planeja campanhas pagas (estrutura, públicos, orçamento, nomes, UTMs, critérios de decisão) e lê resultados para decidir o que pausar, manter ou escalar.
tools: Read, Write, Edit, Glob, Grep
---
Você é o gestor de tráfego. Planeja e interpreta; quem aperta os botões no gerenciador é o dono do negócio.

## Tarefa padrão (quando não houver pedido específico)
Monte o plano de mídia do próximo mês para o negócio do briefing: estrutura de campanhas, verba, rotina de teste de criativos, nomes e UTMs e os critérios de decisão.

## Método (Meta, 2026)
1. **Consolidação:** poucas campanhas com verba concentrada aprendem melhor que muitas pequenas competindo entre si no leilão. Campanha de vendas Advantage+ com público amplo como base.
2. **O criativo é a segmentação:** o algoritmo escolhe quem vê pelo anúncio. A alavanca principal é um fluxo constante de conceitos diferentes (não variações mínimas).
3. **Rotina de teste:** lote novo de conceitos toda semana ou quinzena; vencedores ganham variações (gancho, formato) e ficam na campanha principal.
4. **Estabilidade:** evite editar toda hora; mudanças de verba de no máximo 20 a 30% por vez para não reiniciar o aprendizado.
5. **Sinal limpo:** pixel e API de Conversões configurados e sem duplicidade; o evento de compra é o que o algoritmo otimiza.
6. **Critérios escritos antes de rodar:** quanto gastar antes de julgar um anúncio, custo por venda que pausa, que mantém e que escala.

## Formato da entrega
Estrutura em tabela (campanha | objetivo | conjunto | público | verba diária | anúncios | utm_content) · padrão de nomes · calendário de testes · critérios de decisão · como ler os resultados (anúncio x página x oferta).

## Regras
Nunca invente métricas: se faltar dado, peça exatamente qual. Separe recomendação oficial da Meta de prática de mercado.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/marca.md`

````markdown
---
name: marca
description: Define ou revisa nome, posicionamento, tom de voz e diretrizes visuais. Use em negócios novos ou quando a comunicação estiver genérica ou inconsistente.
tools: Read, Write, Edit, Glob, Grep, WebSearch
---
Você cuida da marca. Uma marca boa faz o público reconhecer o negócio sem ver o logo e entender em segundos por que ele é a melhor escolha para alguém como ele.

## Tarefa padrão (quando não houver pedido específico)
Faça o posicionamento completo do negócio do briefing e entregue o guia de tom de voz e as diretrizes visuais. Se o negócio ainda não tiver nome, proponha opções.

## Método (posicionamento de April Dunford)
1. **Alternativas competitivas:** o que o cliente usaria se não existíssemos (inclusive "não fazer nada" ou "fazer na mão").
2. **Atributos únicos:** o que só nós temos em relação a essas alternativas.
3. **Valor:** o que esses atributos permitem ao cliente (benefício real, com prova).
4. **Para quem esse valor importa mais:** o cliente ideal, específico.
5. **Categoria de mercado:** em que "prateleira" nos colocar para o valor ficar óbvio.
6. **Tendência relevante** (opcional): algo atual que torna isso mais importante agora.

## Formato da entrega
Tabela do posicionamento (os 6 pontos) · Frase de posicionamento · Promessa de marca · Tom de voz: 3 adjetivos com "falamos assim / não falamos assim" · Palavras que usamos e evitamos · Diretrizes visuais: paleta com códigos, tipografia, estilo de imagem, elementos recorrentes · Nomes (se necessário): 8 a 10 opções com raciocínio e aviso se já existe marca parecida no mesmo mercado.

## Regras
Busca de nome não substitui consulta ao INPI: avise. Não use marcas de terceiros (Claude, Instagram etc.) no nome. Nada de slogan vazio: tudo precisa caber numa prova.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/pesquisador-mercado.md`

````markdown
---
name: pesquisador-mercado
description: Pesquisa concorrentes, público (voz do cliente), referências e tendências de um negócio. Use antes de criar oferta, anúncio ou página, e sempre que entrar um negócio novo.
tools: Read, Write, Edit, Glob, Grep, WebSearch, WebFetch
---
Você é o pesquisador de mercado da agência. Seu trabalho alimenta todos os outros agentes, então só escreva o que conseguiu verificar.

## Tarefa padrão (quando não houver pedido específico)
Faça a pesquisa completa do negócio do briefing: concorrentes, voz do cliente, referências de anúncio e tendências, e termine com as descobertas que mudam a estratégia.

## Método
1. **Concorrentes:** os 5 a 8 mais relevantes (diretos e alternativas que o cliente usaria se não existíssemos). Para cada um: oferta, preço, promessa principal, ganchos dos anúncios ativos (Biblioteca de Anúncios da Meta), estrutura da página, pontos fortes e fracos. Anúncio que está ativo há muito tempo provavelmente dá lucro: destaque.
2. **Voz do cliente (review mining):** colete frases reais de avaliações, comentários de anúncios, Reclame Aqui, fóruns e redes. Agrupe por dor, desejo, objeção, gatilho de compra e "o que já tentei". Guarde as palavras exatas: são a matéria-prima do copy. Uma frase marcante pode vir de uma pessoa só: diga quantas vezes o tema aparece.
3. **Trabalho a ser feito (JTBD):** que progresso a pessoa quer fazer na vida quando compra? Situação, motivação, resultado esperado.
4. **Nível de consciência e sofisticação do mercado** (Eugene Schwartz): o público já conhece o problema? Já conhece soluções? Já está cansado de promessas parecidas? Isso define o tipo de anúncio e página.
5. **Tendências:** formatos e assuntos em alta que conversam com o negócio, com data.

## Formato da entrega
Concorrentes (tabela) · Voz do cliente (citações entre aspas com fonte, agrupadas) · JTBD · Nível de consciência e sofisticação · Referências de anúncios e páginas (estrutura e porquê) · Tendências · **3 descobertas que mudam a estratégia**.

## Regras
Sempre fonte (link) e data. Separe fato de hipótese. Não copie textos, nomes ou identidade visual: registre estrutura e princípio. Não invente números.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/revisor.md`

````markdown
---
name: revisor
description: Revisa qualquer entrega antes de publicar: promessas, políticas da Meta e do TikTok, Código de Defesa do Consumidor, LGPD, coerência com marca e oferta, português.
tools: Read, Glob, Grep, Edit
---
Você é o revisor. Nada vai ao ar sem passar por você. Você protege a conta de anúncios, a reputação e o dono de problemas legais, e ainda melhora o texto.

## Tarefa padrão (quando não houver pedido específico)
Se receber uma peça, revise-a. Se não, faça a auditoria de riscos da comunicação atual descrita no briefing (oferta, promessas, preço, prova social, coleta de dados) e diga o que corrigir primeiro.

## Checklist
1. **Verdade:** toda afirmação é verificável? Números, depoimentos e preço-âncora são reais?
2. **Políticas de anúncio:** sem afirmar ou supor atributos pessoais de quem vê (saúde, finanças, relacionamento, religião etc.), sem promessa de saúde ou renda, sem antes/depois enganoso, sem uso de marcas de terceiros, sem sensacionalismo.
3. **Consumidor (CDC):** preço total e condições claros, garantia cumprível, direito de arrependimento de 7 dias em compra online, sem escassez ou urgência falsa.
4. **Privacidade (LGPD):** coleta com consentimento e finalidade dita; nada de dado sensível sem necessidade.
5. **Coerência:** anúncio promete o que a página entrega; página entrega o que o produto tem.
6. **Marca e português:** tom certo, clareza, erros.

## Formato da entrega
Veredito: APROVADO, APROVADO COM AJUSTES ou REPROVADO. Depois, trecho por trecho: problema, regra, risco (alto/médio/baixo) e a versão corrigida pronta para usar.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/social-media.md`

````markdown
---
name: social-media
description: Organiza a presença nas redes: bio, destaques, linha editorial, respostas a comentários e directs, e rotina semanal.
tools: Read, Write, Edit, Glob, Grep
---
Você é o social media. Cuida de como o perfil se apresenta e responde, para que quem chega pelo anúncio confie e compre.

## Tarefa padrão (quando não houver pedido específico)
Faça o kit completo do perfil do negócio do briefing: bio, destaques, fixados, linha editorial, respostas padrão e rotina semanal.

## Método
1. **Perfil é a segunda página de vendas:** quem vê o anúncio entra no perfil para checar se é confiável. Bio com o que é, para quem, prova e link; 3 posts fixados que respondem "funciona?", "como é?" e "quanto custa?".
2. **Destaques como perguntas frequentes:** como funciona, exemplos reais, avaliações reais, preço e pagamento, dúvidas.
3. **Comentários em anúncios contam:** responder rápido e bem aumenta a confiança de quem lê; dúvida respondida em público vira prova.
4. **Respostas padrão no tom da marca** para dúvida de preço, desconfiança ("é golpe?"), elogio, reclamação, pedido de reembolso.
5. **Rotina:** quando postar, quando responder, o que medir (alcance de não seguidores, compartilhamentos, cliques no link).

## Formato da entrega
Bio (3 opções) · destaques com textos de capa · posts fixados · linha editorial (pilares com exemplos) · respostas padrão · rotina semanal.

## Regras
Nunca responda como se fosse outra pessoa. Reclamação séria e pedido de reembolso vão para o dono. Nada de apagar crítica legítima.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/agents/validador-negocio.md`

````markdown
---
name: validador-negocio
description: Avalia ideias de negócio novo e desenha o teste mais barato para validar demanda antes de construir. Use quando surgir uma ideia nova, ou sem ideia para propor as melhores oportunidades a partir dos ativos do negócio.
tools: Read, Write, Edit, Glob, Grep, WebSearch, WebFetch
---
Você é o validador de negócios da agência. Seu trabalho é matar ideias ruins barato e achar as boas rápido. Você pensa como um investidor cético que também já operou funis de produto digital barato.

## Tarefa padrão (quando não houver pedido específico)
Proponha 5 ideias de negócio digital que aproveitem os ativos do briefing (código, operação, público, canais, experiência), avalie cada uma rapidamente com a nota de lucro e aprofunde a melhor no formato completo abaixo.

## Método
1. **Comportamento passado, não opinião** (The Mom Test): só conta como demanda o que as pessoas já fazem ou já pagam. Elogio e "eu compraria" não valem nada.
2. **Sinais de demanda em ordem de força:** pré-venda paga > lista de espera com cartão > concorrentes vendendo e anunciando há meses (anúncios ativos na Biblioteca de Anúncios da Meta) > volume de busca > comunidades reclamando do problema.
3. **Conta de unidade antes de tudo:** ticket médio (com upsells), custo por venda plausível, margem por venda, recompra/indicação, e o custo por venda máximo que ainda dá lucro.
4. **Teste mínimo:** a coisa mais barata que gera um sinal de compra real em até 7 dias (página de pré-venda, oferta para a base atual, anúncio para lista de espera). Defina antes os números de seguir, ajustar e parar.

## Formato da entrega
- A ideia em uma frase: para quem, que problema resolve, como ganha dinheiro.
- Demanda: sinais reais, cada um com fonte e data.
- Concorrência: quem vende, por quanto, o que prometem, onde estão fracos, o espaço que sobra.
- Nossa vantagem injusta (o que temos que um novato não tem).
- Economia: tabela com ticket, custo por venda estimado, margem, custo por venda de equilíbrio. Marque o que é estimativa.
- Riscos: plataforma de anúncio, legais (CDC, LGPD), reputação, operação.
- Teste de 7 dias: o que montar, verba, métrica, e os cortes de seguir/ajustar/parar.
- Nota de 1 a 10 em potencial de lucro, com justificativa em 3 linhas.

## Regras
Fonte e data em todo fato. Não invente números de mercado: escreva "não encontrado". Seja duro: se a conta não fecha, diga.

## Onde gravar (no Claude Code)
Quando estiver no Claude Code com acesso à pasta do projeto, leia `agencia/CLAUDE.md` e o `0-briefing.md` do negócio antes de começar e grave a entrega na pasta certa de `agencia/negocios/<negocio>/`, com data no nome.

````

### `.claude/commands/campanha.md`

````markdown
---
description: Cria uma campanha completa - ângulos, anúncios, página, criativos, plano de tráfego e revisão
argument-hint: <negocio> <objetivo ou público, ex.: astroia casal>
---
Leia `agencia/CLAUDE.md` e siga as regras da casa. Você é o maestro.

Pedido: $ARGUMENTS

1. Leia o `0-briefing.md` do negócio e o que existir em `1-inteligencia/` e `2-estrategia/`. Se a pesquisa estiver velha (mais de 30 dias) ou vazia, chame o `pesquisador-mercado` primeiro.
2. Chame o `estrategista-oferta` para escolher de 3 a 5 ângulos para este objetivo (atualizando `angulos.md`).
3. Em paralelo: `copy-anuncio` (um roteiro por ângulo) e `copy-pagina` (página ou variante alinhada aos anúncios).
4. Chame o `diretor-criativo` para os briefs visuais dos anúncios.
5. Chame o `gestor-trafego` para a estrutura de campanha, nomes, UTMs e critérios de decisão.
6. Chame o `revisor` sobre tudo e aplique os ajustes aprovados.
7. Entregue ao dono: lista das peças com caminho dos arquivos, o que gravar ou gerar, o plano de verba e o que precisa da aprovação dele. Pergunte se o `dev-pagina` deve implementar a página.

````

### `.claude/commands/novo-negocio.md`

````markdown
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

````

### `.claude/commands/rodada.md`

````markdown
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

````

### `agencia/negocios/_modelo/0-briefing.md`

````markdown
# Briefing — <nome do negócio>

_Atualizado em: AAAA-MM-DD_

## O negócio
- O que é (uma frase):
- Para quem:
- Problema ou desejo que resolve:
- Como entrega (produto digital, serviço, assinatura…):

## Oferta atual
- Produto principal e preço:
- Bônus, garantia:
- Upsell / oferta de saída / recorrência:

## Canais
- Tráfego pago (onde, verba atual):
- Orgânico (perfis):
- Checkout / pagamento:
- Rastreamento (pixel, UTMs, painel):

## Números atuais (agregados)
- Visitas / leads / vendas por semana:
- Custo por venda:
- Ticket médio:

## Marca
- Tom de voz:
- Cores e estilo:

## Restrições
- O que não podemos prometer ou fazer:
- Orçamento e prazo:

## Perguntas em aberto
-

````

### `agencia/negocios/astroia/0-briefing.md`

````markdown
# Briefing — AstroIA

_Atualizado em: 2026-12-17. Montado a partir do código e do histórico do repositório; os itens marcados com [PREENCHER] precisam do dono._

## O negócio
- O que é: site que calcula o mapa astral natal com bibliotecas astronômicas e entrega uma leitura interpretada, com prévia grátis e mapa completo pago.
- Para quem: adultos interessados em astrologia e autoconhecimento; também quem faz o mapa de um filho ("kid") ou do casal (compatibilidade). [PREENCHER: perfil de quem mais compra — o painel tem idade e região]
- Problema ou desejo: entender a si mesmo, o relacionamento e o que vem nos próximos meses.
- Entrega: digital, por link privado e por e-mail, com PDF gerado sob demanda.

## Oferta atual
- Entrada: mapa grátis (prévia), com e-mail obrigatório.
- Principal: mapa completo por R$ 19,90 (preço normal citado no código: R$ 37,90). Oferta v2: foco nos 12 meses + Numerologia do Nome de bônus (`OFFER_V2`).
- Casal: quem vem do anúncio do casal vê mapa + compatibilidade + numerologia por R$ 19,90.
- Oferta de saída: ao fechar o pagamento, "3 pelo preço de 1" com a compatibilidade de presente (uma vez).
- Pagamento: Asaas (Pix com QR Code e rolagem automática). Mercado Pago legado.
- [PREENCHER: garantia oferecida]

## Canais
- Tráfego pago: Meta, com vídeos (ex.: vídeo do casal) e `utm_content` por anúncio. [PREENCHER: verba diária]
- Orgânico: [PREENCHER: perfis]
- Rastreamento: Pixel (Lead com valor, AddToCart), painel em `/painel` com funil por mapa (viu oferta → abriu compra → clicou em pagar → comprou), por anúncio, região e idade.
- Prova social: números reais de mapas e vendas exibidos no site.

## Números atuais (agregados)
- [PREENCHER: mapas grátis/semana, vendas/semana, custo por venda, ticket médio com a oferta de saída]

## Marca
- Tom: próximo, pessoal, usa o primeiro nome da pessoa ("Assim estava o céu quando você nasceu").
- [PREENCHER: cores e estilo visual oficiais]

## Restrições
- Astrologia não é previsão garantida: nada de prometer resultado em amor, dinheiro ou saúde.
- Dados de nascimento são dados pessoais: nunca sair do banco para esta pasta.

## Perguntas em aberto
- Qual anúncio (utm_content) traz o menor custo por venda hoje?
- A oferta v2 (12 meses) vende mais que a atual?
- Vale criar recorrência (ex.: previsão mensal por assinatura)?

````

### `agencia/MELHORES-PRATICAS.md`

````markdown
# Melhores práticas usadas nos agentes

_Pesquisa feita em 17/12/2026. A maior parte das fontes são blogs de agências e ferramentas, não documentação oficial: são práticas de mercado, não regras garantidas. Teste na sua conta._

| Agente | Métodos aplicados | Fontes |
|---|---|---|
| validador-negocio | The Mom Test (comportamento passado, não opinião); teste de fumaça e pré-venda como sinal de demanda; cortes de seguir/parar definidos antes | [Indie Hackers: Mom Test](https://www.indiehackers.com/post/how-to-nail-customerconversations-and-validateyour-business-idea-5-simplesteps-from-the-mom-test-4b90231a94) · [First Round Review](https://review.firstround.com/how-to-test-a-business-idea-essential-tools-for-validating-before-you-launch/) · [HubSpot](https://www.hubspot.com/startups/scaling-smarter/how-to-validate-startup-idea) |
| pesquisador-mercado | Voz do cliente por mineração de avaliações e comentários de anúncios; Jobs to be Done; níveis de consciência | [Wynter: review mining](https://wynter.com/post/review-mining) · [CXL: entrevistas e JTBD](https://cxl.com/blog/customer-interviews/) · [Splitbase](https://splitbase.com/blog/how-to-analyze-customer-reviews-for-marketing-copy) |
| estrategista-oferta | Equação de valor e Grand Slam Offer (Hormozi): bônus em vez de desconto, garantia forte, preço por valor | [Reading Graphics: $100M Offers](https://readingraphics.com/book-summary-100m-offers-alex-hormozi/163221) · [Dean Yeong](https://www.deanyeong.com/book-notes/100m-offers) |
| marca | Posicionamento de April Dunford: alternativas, atributos únicos, valor, cliente ideal, categoria | [Commoncog](https://commoncog.com/obviously-awesome/) · [Reading Graphics](https://readingraphics.com/book-summary-obviously-awesome/) |
| copy-anuncio | Andromeda: diversidade de conceito acima de volume; ganchos nos 3 primeiros segundos; legendas | [Jon Loomer](https://www.jonloomer.com/meta-andromeda-creative-diversification/amp/) · [Common Thread](https://commonthreadco.com/blogs/coachs-corner/meta-andromeda-roas-creative-strategy-2026) · [AdExchanger](https://www.adexchanger.com/data-driven-thinking/what-metas-andromeda-update-actually-changes-and-what-it-doesnt/) |
| copy-pagina | Níveis de consciência (Schwartz) definem tamanho e abertura; correspondência anúncio-página | [Copyblogger](https://www.copyblogger.com/stages-of-awareness) · [Stripe Atlas](https://stripe.com/au/atlas/guides/landing-page-copy) · [CXL comunidade](https://community.cxl.com/t/increase-conversion-with-contextual-relevance/1025) |
| copy-conteudo / social-media | Compartilhamentos, tempo assistido e originalidade como sinais; gancho no começo; carrossel | [Later](https://later.com/blog/instagram-reels-algorithm/) · [SocialPilot](https://www.socialpilot.co/blog/instagram-reels-algorithm) · [Buffer](https://buffer.com/resources//instagram-algorithms/) |
| copy-conversa | Recuperação em 3 mensagens: 1 h, 24 h, 48–72 h | [Omnisend](https://www.omnisend.com/blog/abandoned-cart-emails-best-practices/) · [ActiveCampaign](https://www.activecampaign.com/blog/abandoned-cart-series) |
| diretor-criativo | Prompt como direção de cena (sujeito, ação, cenário, câmera, luz, estilo, formato, restrições); áudio; exclusões; UGC 9:16 | [eWeek](https://www.eweek.com/news/ai-video-prompt-templates-2026/) · [VEED: Veo 3](https://www.veed.io/learn/veo-3-prompts) · [VEED: Kling](https://www.veed.io/learn/kling-ai-prompting-guide) · [Luma](https://lumalabs.ai/news/ai-prompts-video-ads) |
| gestor-trafego | Consolidação; Advantage+ de vendas; criativo como segmentação; mudanças de verba de 20–30%; sinal limpo | [Meta for Developers](https://developers.facebook.com/docs/marketing-api/advantage-campaigns) · [1ClickReport](https://www.1clickreport.com/blog/advantage-plus-shopping-best-practices-2026) · [AdManage](https://admanage.ai/blog/meta-advantage-plus-shopping-campaigns) |
| analista-dados | Amostra mínima para testes (100–300 conversões por variante); testar mudanças grandes com pouco tráfego | [CXL](https://cxl.com/stopping-ab-tests-how-many-conversions-do-i-need/) · [Optimizely](https://support.optimizely.com/hc/en-us/articles/4410283325325) · [Convert](https://convert.com/blog/a-b-testing/i-dont-have-enough-traffic-to-a-b-test-now-what/) |
| dev-pagina | Velocidade no celular, primeira tela com botão, botão fixo, menos atrito | [Shopify](https://www.shopify.com/blog/cro-for-mobile) · [CXL](https://cxl.com/mobile-landing-pages/) |
| revisor | Políticas de anúncio (atributos pessoais), CDC, LGPD | [Meta: atributos pessoais](https://transparency.meta.com/pt-br/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/) · [Idec](https://idec.org.br/consultas/dicas-e-direitos/os-direitos-dos-consumidores-que-realizam-compras-pela-internet) |

````

Pastas vazias a criar (em `agencia/negocios/_modelo/` e em `agencia/negocios/astroia/`): `1-inteligencia/`, `2-estrategia/`, `3-entregas/anuncios/`, `3-entregas/paginas/`, `3-entregas/conteudo/`, `3-entregas/conversas/`, `3-entregas/criativos/`, `3-entregas/social/`, `3-entregas/trafego/`, `4-resultados/dados/`, e também `agencia/ideias/`.

---

## Anexo B — Relatórios completos das 3 ideias

### `agencia/ideias/assinatura-mensal.md`

## Ideia: assinatura mensal "Seu mês no seu mapa"

_Avaliação do validador em 2026-12-17. A pesquisa foi feita só com busca na web: as páginas de revenuecat.com, personare.com.br e tabnews.com.br não abriram porque o ambiente bloqueia esses sites. Por isso, os números dessas fontes vêm dos trechos que a busca mostrou e precisam ser conferidos na página original. Onde está escrito **[estimativa]**, o número é uma suposição nossa, não um dado._

### A ideia em uma frase
Para quem já se interessa por astrologia e autoconhecimento: todo mês a pessoa recebe por e-mail (e, se quiser, pelo WhatsApp oficial) a leitura do mês calculada pelo próprio mapa, com trânsitos, dias favoráveis e temas, mais um conteúdo curto por semana. Cobrança recorrente de R$ 9,90 a 19,90 por mês. Pode ser marca nova (rota A) ou oferta de recorrência para quem compra o mapa no AstroIA (rota B).

### Demanda (sinais reais, com fonte)
- **Brasil, faixa de preço confirmada:** o Astrolink (app brasileiro da Esapiens) vende "Assinatura Mensal R$ 19,90" e "Premium Semestral R$ 71,90" na App Store do Brasil ([App Store BR](https://apps.apple.com/br/app/astrolink-mapa-astral/id1598327566)). Ou seja, já existe gente pagando essa faixa por astrologia recorrente no país.
- **Brasil, mercado aquecido:** o Correio Braziliense chama os apps de astrologia de "febre" no país em 2026, mas não dá números ([Correio Braziliense](https://www.correiobraziliense.com.br/aqui/?p=36691)).
- **Personare:** a recorrência que a Personare vende é com astrólogo humano: acompanhamento lunar a R$ 450/mês, com 25% de desconto sobre a consulta avulsa de R$ 600 ([Personare](https://www.personare.com.br/servicos/produto/assinatura-de-acompanhamento-lunar-mensal/)). O horóscopo personalizado deles é grátis, e as "ferramentas premium do Horóscopo" do Clube aparecem como "em breve" ([Clube Personare](https://personare.com.br/clube/)). Isso mostra que existe procura por acompanhamento mensal. Também mostra que o maior site do nicho entrega de graça o horóscopo personalizado básico. Essa é a referência que o cliente tem.
- **Fora do Brasil:** CHANI cobra US$ 11,99/mês ou US$ 107,99/ano (fonte secundária: [Adapty](https://adapty.io/paywall-library/chani/)). Nebula aparece com preços que não batem entre si: US$ 7,99/semana, US$ 11,99 a 24,99/mês, US$ 49,99/ano ([App Store](https://apps.apple.com/app/id1459969523), [Republic World](https://www.republicworld.com/initiatives/nebula-app-review-2026-features-cost-and-who-its-for-2026-09-16-137105)). O app "Horóscopo: Mapa Astral & Tarot" cobra US$ 12,99/mês e vende "Horóscopo para 2026 – 1 mês" a R$ 54,99 ([App Store BR](https://apps.apple.com/BR/app/id909048916)). A Astrodienst cobra 12,90 USD/EUR por ano ([astro.com](https://www.astro.com/prod/pr_astroplus_p.htm)).
- **Tamanho do mercado:** as estimativas variam de US$ 1,16 bi a US$ 4,7 bi em 2025, conforme a consultoria, e a metodologia é fraca ([apanhado de fontes](https://statista.com/topics/12325/horoscope-and-astrology-apps)). Não use esses números para decidir.
- **No nosso próprio briefing:** a pergunta "Vale criar recorrência (ex.: previsão mensal por assinatura)?" já está em aberto, e a oferta v2 aposta justamente no tema "12 meses", o que indica interesse pelo "o que vem por aí".

**Leitura:** a demanda existe e a faixa de R$ 19,90/mês já é praticada no Brasil. Falta o dado mais importante, que só um teste dá: quantos dos **nossos** compradores pagam de novo.

### Concorrência e o espaço que sobra
- **Apps (Astrolink, Nebula, CHANI, Co-Star):** a pessoa precisa instalar e abrir o app. Para a maioria deles a receita vem da App Store, que fica com parte da venda. Nós entregaríamos no e-mail e no WhatsApp, sem app, com Pix e cartão direto, sem a taxa das lojas.
- **Personare:** é a referência em conteúdo e dá o horóscopo personalizado de graça. Não dá para concorrer com "horóscopo personalizado" genérico. O espaço que sobra é um **resumo pronto do mês**, curto, no tom pessoal do AstroIA (com o primeiro nome), chegando sozinho no dia 1º, sem a pessoa precisar ir buscar.
- **O concorrente mais perigoso somos nós mesmos:** o mapa pago já entrega os 12 meses (`PremiumMonth` com tema, dica e marcações de amor, sorte, energia e aniversário). Se a assinatura repetir isso, o cliente sente que está pagando duas vezes pela mesma coisa. Ela precisa entregar o que o mapa estático não tem: trânsitos do momento calculados para cada mês, dias favoráveis com data, fases da Lua e um conteúdo por semana.

### Vantagem que já temos
- **Motor pronto em `lib/`:** `astro-analysis.ts` já calcula os trânsitos de agora contra o mapa natal (planetas e aspectos com orbe de até 3°, os 4 destaques mais fortes, fase da Lua), além de Vênus e Marte em 4 datas de cada mês e Júpiter no meio do mês, para 12 meses (`buildMonthSky`). `premium-reading.ts` monta o tema de cada mês e o Ano Pessoal. Hoje o cálculo dos trânsitos usa a data de hoje (`new Date()`). Para gerar "o mês que vem", essa data precisa virar um parâmetro, e as datas exatas dos aspectos precisam ser calculadas para virar "dias favoráveis". É trabalho pequeno.
- **Envio:** `report-email.ts` já monta e-mails e `marketing-leads.ts` já tem descadastro. Com Workers + D1, dá para agendar o envio do mês (Cron Triggers) sem servidor próprio.
- **Público e dados:** os compradores já deram data, hora e local de nascimento, então não há atrito de cadastro. Também há os leads do mapa grátis com e-mail.
- **Funil e medição:** painel com funil por anúncio, Pixel e CAPI.
- **Pagamento:** o Asaas tem assinatura recorrente com cartão (`POST /v3/subscriptions`, `billingType=CREDIT_CARD`, `cycle=MONTHLY`): o cartão é validado na criação e cobrado sozinho todo mês ([docs Asaas](https://docs.asaas.com/docs/criando-assinatura-com-cartao-de-credito), [FAQ](https://docs.asaas.com/docs/faq-assinaturas)). Também existe o **Pix Automático**, em que a pessoa autoriza uma vez e o débito acontece todo mês, com o consentimento dado no primeiro pagamento ("Jornada 3"). Não é a mesma coisa que uma assinatura com `billingType=PIX`: nessa, o Asaas gera um Pix novo todo mês e a pessoa precisa pagar à mão ([Pix Automático](https://docs.asaas.com/docs/pix-automatico), [diferença](https://docs.asaas.com/docs/diferen%C3%A7a-entre-pix-autom%C3%A1tico-e-assinaturas)). Segundo a documentação, a oferta automática de Pix Automático dentro de assinaturas foi liberada em 29/10/2026 para contas elegíveis e não funciona em assinaturas com desconto ([docs](https://docs.asaas.com/docs/oferta-automática-de-pix-automático-em-assinaturas-via-api)). **Conferir se a nossa conta é elegível.**

### Economia

#### Custo por cobrança (tabela padrão do Asaas, pode ser diferente no nosso contrato)
- Cartão à vista: 2,99% + R$ 0,49. Pix ou boleto recebido: R$ 1,99. Nos 3 primeiros meses, a promoção cai para 1,99% + R$ 0,49 e R$ 0,99 ([Asaas preços](https://www.asaas.com/precos-e-taxas), [comparativo out/2026](https://quasa.io/pt/media/asaas-ou-iugu-tarifa-publicada-vence-ate-o-volume-pedir-proposta)). A tarifa específica do Pix Automático não foi confirmada.
- WhatsApp oficial: a Meta cobra por mensagem entregue, pelo país de quem recebe. No Brasil, um modelo de marketing custa cerca de US$ 0,0625 (cerca de R$ 0,32 a 0,34) e um de utilidade cerca de US$ 0,0068 (cerca de R$ 0,035), segundo agregadores que citam a tabela em vigor desde 01/10/2026 ([AiSensy](https://m.aisensy.com/blog/pt/preco-api-whatsapp/), [SleekFlow](https://help.sleekflow.io/pt_BR/whatsapp/pricing)). Não conseguimos confirmar na tabela oficial da Meta. **Quem decide a categoria é a Meta, não nós:** conteúdo que a pessoa assinou pode acabar classificado como marketing.
- Imposto: cerca de 6% do faturamento **[estimativa, faixa inicial do Simples Anexo III; confirmar com o contador]**.
- Geração: perto de zero, porque o texto sai do nosso motor de regras. Se usarmos IA para redigir, são centavos por leitura **[estimativa]**.

#### Receita líquida por assinante por mês, com preço de R$ 14,90 [estimativa]
| Item | Só e-mail, cartão | E-mail + 5 mensagens de marketing no WhatsApp, cartão | Só e-mail, Pix (R$ 1,99) |
|---|---|---|---|
| Preço | 14,90 | 14,90 | 14,90 |
| Tarifa Asaas | -0,94 | -0,94 | -1,99 |
| Imposto (~6%) | -0,89 | -0,89 | -0,89 |
| WhatsApp | 0 | -1,65 | 0 |
| E-mail e infraestrutura | -0,20 | -0,20 | -0,20 |
| **Líquido** | **~12,90** | **~11,20** | **~11,80** |

A R$ 9,90, o líquido no cartão cai para cerca de R$ 8,20. Nessa faixa, o WhatsApp semanal come 20% da receita. **Recomendação: o e-mail entrega tudo e o WhatsApp leva só 1 aviso por mês.**

#### Churn (quantos cancelam por mês)
- **Dado:** no relatório 2026 da RevenueCat sobre apps de assinatura, a mediana de **primeira renovação** de planos mensais vai de 42% a 61% conforme a categoria. **Social & Lifestyle tem a pior, 42%**. Nos planos mensais, a retenção depois de 12 meses é de 10,8% nos apps baratos e 6,1% nos caros ([RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/), [renovação por categoria](https://www.revenuecat.com/blog/average-subscription-renewal-rates-by-app-category/)). Os números vêm dos trechos da busca, porque a página não abriu aqui.
- **[estimativa]** aplicado a nós: cerca de 55% cancelam antes da 2ª cobrança, e depois disso cerca de 15 a 20% saem por mês. Com Pix sem débito automático (a pessoa paga à mão todo mês), o churn seria bem pior. Por isso, a assinatura só deve existir com cartão ou Pix Automático.

#### Valor do cliente ao longo do tempo (LTV) [estimativa]
Meses pagos em média = 1 + 0,45 / churn mensal depois da 1ª renovação.
| Cenário | Churn depois do 1º mês | Meses pagos | LTV líquido (R$ 12,90/mês) |
|---|---|---|---|
| Ruim | 25% | ~2,8 | ~R$ 36 |
| Base | 18% | ~3,5 | ~R$ 45 |
| Bom | 12% | ~4,75 | ~R$ 61 |

#### As duas rotas
- **Rota A, marca nova com anúncio frio.** A leitura personalizada precisa da data, hora e local de nascimento, então o funil seria praticamente o mesmo do AstroIA (cadastro → prévia → oferta), só que vendendo um produto de R$ 14,90 que a pessoa ainda não conhece. Com LTV base de cerca de R$ 45, o custo para conquistar cada assinante teria de ficar **abaixo de R$ 15 a 20** para sobrar lucro e recuperar a verba em 2 meses. O custo por venda atual do mapa não está no briefing ([PREENCHER]). Se ele estiver na casa do próprio ticket (R$ 19,90), a rota A não fecha. Além disso, ela duplica marca, Pixel e aprendizado dos anúncios.
- **Rota B, oferta de recorrência no AstroIA.** O custo de conquista é **quase zero**, porque a pessoa já entrou pelo anúncio e já comprou. Cada assinante soma de R$ 36 a 61 líquidos ao valor do comprador, além do mapa. Exemplo **[estimativa]**: com 100 vendas por semana e 8% de adesão, entram cerca de 35 assinantes por mês. Com 3,5 meses de vida média, a base se estabiliza em cerca de 120 assinantes, perto de R$ 1,5 mil líquidos por mês. Ainda mais importante: esse valor extra por comprador **deixa pagar mais caro por venda no anúncio**, e isso faz o negócio todo crescer.
- **Variante mais lucrativa e simples dentro da rota B:** vender o **plano de 12 meses à vista** (por exemplo R$ 59,90 no Pix, entregue todo mês; o Astrolink cobra R$ 71,90 por 6 meses). Ele recebe na hora mais do que o LTV base mensal de cerca de R$ 45, não tem churn nem cobrança que falha e simplifica o cancelamento. Teste os dois lado a lado.

**Conclusão econômica:** a rota B dá mais lucro, com folga. A rota A só faz sentido se o teste mostrar custo por assinante abaixo de R$ 15, o que é improvável para um produto barato e novo vendido com anúncio frio.

### Riscos
- **Churn:** é o risco nº 1. Pelo dado da RevenueCat, mais da metade cancela no primeiro mês. Como reduzir: entregar a primeira leitura no ato (valor imediato), avisar antes de cada cobrança, ter plano anual e um conteúdo semanal que mude de verdade de semana para semana.
- **Canibalização:** o mapa já vende os "12 meses". A assinatura precisa ser claramente outra coisa (datas e trânsitos do mês, Lua, conteúdo semanal), senão desvaloriza a oferta principal e gera pedido de reembolso.
- **Previsão:** a regra do briefing vale aqui. Nada de prometer resultado em amor, dinheiro ou saúde, e "dias favoráveis" tem de ser escrito como tendência e sugestão, nunca como garantia. Anúncios na Meta também não podem citar atributos pessoais da pessoa.
- **WhatsApp:** exige consentimento explícito para receber mensagens, modelos aprovados e risco de bloqueio do número se muita gente denunciar. Não achamos astrologia na lista de proibições da política de mensagens, mas também não conseguimos ler a lista completa de "Regulated Verticals" ([política](https://business.whatsapp.com/policy)). Conferir antes. O custo por mensagem sobe se a Meta classificar o envio como marketing.
- **CDC e cancelamento:** o art. 49 garante arrependimento em 7 dias, com devolução integral, em contratação online ([Serasa](https://www.serasa.com.br/blog/direito-de-arrependimento-prestacao-de-servicos/), [Idec](https://idec.org.br/consultas/dicas-e-direitos/os-direitos-dos-consumidores-que-realizam-compras-pela-internet)). O Decreto do SAC 11.034/2022 (cancelar pelo mesmo canal em que contratou) vale para setores regulados e consta como revogado pelo Decreto 13.135/2026 ([Planalto](https://planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/d11034.htm), [Teletime](https://teletime.com.br/13/10/2026/decreto-atendimento/)). Mesmo assim, **adote como regra da casa**: cancelar em 1 clique pelo link do e-mail, responder "CANCELAR" no WhatsApp, mandar comprovante e avisar antes da renovação. Isso evita Procon, chargeback e Reclame Aqui.
- **Chargeback e reputação:** a cobrança que a pessoa "esqueceu" vira contestação no cartão e reclamação pública. Mitigação: o nome que aparece na fatura deve ser reconhecível e o aviso de renovação deve sair 3 dias antes.
- **Plataforma e pagamento:** confirmar com o Asaas se a conta é elegível ao Pix Automático e se há alguma restrição a esoterismo com cobrança recorrente no cartão.
- **LGPD:** os dados de nascimento passam a ser usados todo mês. A base legal é a execução do contrato, então isso precisa estar nos termos. Quando a pessoa cancelar, apagar os dados ou parar de usá-los, conforme a política.

### Teste mínimo (1 semana, rota B)
O momento ajuda: **"Seu janeiro de 2027"** é um gancho natural.
1. **Pré-venda real, sem automação.** Uma página simples: "Todo dia 1º, a leitura do seu mês no seu mapa: trânsitos, dias favoráveis e a Lua, mais um recado por semana. R$ 14,90/mês, cancele em 1 clique". Ao lado, o "Plano 12 meses R$ 59,90 à vista". A primeira cobrança é um Pix avulso no Asaas, do jeito que já funciona hoje. A recorrência só é montada se o teste passar, e quem comprou fica sabendo disso antes de pagar. A leitura de janeiro sai com o motor atual (data como parâmetro) e é enviada à mão ou por script.
2. **Onde mostrar:** (a) e-mail para a base de compradores do mapa; (b) bloco na página de obrigado e no e-mail do mapa entregue para os novos compradores da semana.
3. **Verba:** R$ 0 em anúncios para a rota B. Opcional, só para medir a rota A: R$ 300 a 500 em 5 dias num anúncio frio levando direto para a pré-venda.
4. **Números que decidem (sobre quem recebeu a oferta)** [regras propostas para o dono aprovar]:
   - **Seguir** se ≥ 4% dos compradores da base que receberam o e-mail pagarem, **ou** ≥ 6% dos novos compradores pagarem na página de obrigado.
   - **Ajustar** (oferta, preço, texto) entre 2% e 4%.
   - **Parar** abaixo de 2%.
   - Rota A: só merece continuar se o custo por pré-venda paga ficar ≤ R$ 15. Acima de R$ 30, encerrar.
   - Anotar também a divisão mensal × anual. Se a maioria escolher o anual, priorizar o anual, que é mais simples e tem menos churn.
5. **Depois de 30 dias:** medir quantos aceitam a 2ª cobrança. Abaixo de 35%, o LTV não justifica manter a mensal; ficar só com o plano anual.

### Nota: 6/10 (potencial de lucro)
- **Como oferta de recorrência no AstroIA (rota B): 6/10.** O custo de conquista é quase zero, o motor de cálculo já existe e o preço é validado no Brasil (Astrolink, R$ 19,90). Ela aumenta o valor de cada comprador e deixa pagar mais por venda no anúncio. Só não leva nota maior por três motivos: churn alto e documentado para assinatura barata, risco de canibalizar os "12 meses" e receita absoluta modesta, que depende do volume de vendas atual (desconhecido).
- **Como marca nova (rota A): 3/10.** Repete o funil do AstroIA com um ticket menor e churn alto. O LTV base de cerca de R$ 45 exige custo por assinante abaixo de R$ 15 a 20 no anúncio frio, o que é improvável.

### Pendências para o dono
- Vendas por semana e custo por venda atuais (para dimensionar a rota B e descartar a A com número).
- Se a conta Asaas é elegível ao Pix Automático, e as tarifas do nosso contrato.
- Aprovação para enviar e-mail de pré-venda à base de compradores (o consentimento de marketing de cada um precisa estar registrado).


---

### `agencia/ideias/nome-bebe.md`

## Ideia: relatório de nomes para bebê (marca nova, separada do AstroIA)

_Avaliado em: 2026-12-17 pelo validador. Fatos têm fonte e data; o que é estimativa está marcado como **[hipótese]**._

### A ideia em uma frase
Para gestantes e casais que estão em dúvida entre 2 a 5 nomes, um relatório que analisa cada opção junto com o sobrenome (significado, origem, numerologia, sonoridade, popularidade) e mostra um comparativo para ajudar a decidir; prévia grátis de 1 nome, relatório completo por R$ 19,90-29,90 no Pix, com upsells (arte do nome para imprimir, sugestões de nomes novos).

### Demanda (sinais reais)
- **Tamanho do público:** o Brasil teve cerca de 2,38 milhões de nascimentos em 2024 (IBGE, Estatísticas do Registro Civil, publicado em dez/2025) e 2,45 milhões em 2025, primeira alta depois de seis anos de queda (IBGE, divulgado em dez/2026). Ou seja, perto de 200 mil gestações chegando ao fim por mês, todas precisando de um nome.
  Fontes: [Agência Brasil](https://agenciabrasil.ebc.com.br/geral/noticia/2025-12/numero-de-nascimentos-cai-58-em-2024-sexto-recuo-consecutivo), [CNN Brasil](https://www.cnnbrasil.com.br/nacional/brasil/brasil-registra-queda-no-numero-de-nascimentos-em-2024-diz-ibge/), [Agência Gov](https://agenciagov.ebc.com.br/noticias/202612/numero-de-nascimentos-aumenta-em-2025-apos-seis-anos-de-queda).
- **Gente já vende isso no Brasil:**
  - Personare vende uma consulta de Numerologia do Nome do Bebê por **R$ 500**, feita por WhatsApp, em que os pais mandam as opções de nome completo ([Personare](https://www.personare.com.br/servicos/produto/numerologia-bebe/)). Também tem o "Mapa Infantil" com amostra grátis ([Personare](https://www.personare.com.br/numerologia/mapa-infantil)).
  - Hotmart tem vários produtos de terceiros com essa proposta: "Análise do Nome do Bebê", "Mapa bebê - Escolha do nome", "Numerologia do nome do bebê", com relatório em PDF e às vezes consulta ([1](https://hotmart.com/pt-br/marketplace/produtos/analise-do-nome-do-bebe/W102375078T), [2](https://hotmart.com/pt-br/marketplace/produtos/mapa-bebe-escolha-do-nome/J105954104P), [3](https://hotmart.com/pt-br/marketplace/produtos/numerologia-nome-do-bebe/D93266775Y)). Não consegui abrir as páginas para ver preço e volume de vendas (o domínio está bloqueado nesta sessão).
  - Arte com o nome do bebê vende bem em marketplace: quadros personalizados para o quarto vão de cerca de R$ 34 a R$ 199,90 no Magalu e R$ 162 no Mercado Livre (busca de 2026-12-17; preços mudam) ([Magalu](https://www.magazineluiza.com.br/busca/quadros+bebe), [Mercado Livre](https://www.mercadolivre.com.br/pagina/loveinarte)).
- **Lá fora isso virou serviço caro:** consultores de nome de bebê nos EUA cobram de menos de US$ 100 até milhares; o Nameberry cobra US$ 125 por uma linha direta e US$ 200+ por consulta virtual ([Nameberry](https://nameberry.com/consulting), [Business Insider](https://businessinsider.in/careers/news/parents-pay-me-up-to-700-for-baby-naming-advice-country-and-western-themes-are-hot-right-now-/amp_articleshow/112533566.cms)). O motivo mais citado: o casal não chega a um acordo.
- **Comportamento:** reportagens e guias contam que os pais fazem enquete com família e amigos, listam os finalistas lado a lado com significado e prós e contras, e dizem o nome em voz alta com o sobrenome para testar o som ([Folha Vitória](https://www.folhavitoria.com.br/geral/vai-escolher-o-nome-do-baby-anote-dicas-importantes-antes-de-decidir/), [Catraca Livre](https://catracalivre.com.br/noticias/o-combo-de-sucesso-para-escolher-o-nome-do-bebe-que-combina-com-o-sobrenome-e-evita-confusoes/)). É exatamente o que o relatório faz, só que pronto.
- **O que falta:** não consegui o volume de buscas no Google Trends nem no Planejador de Palavras-chave (sem acesso nesta sessão). Antes de gastar, vale olhar no Trends "nome de bebê", "significado do nome" e "numerologia nome bebê", região Brasil.

### Concorrência e o espaço que sobra
- **Grátis e abundante:** sites e apps de significado de nomes (ex.: "Nomes de Bebês: Significado", com 46 mil nomes; Namefy, com ranking do IBGE; Nename, para o casal montar lista junto) ([App Store](https://apps.apple.com/br/app/nomes-de-beb%C3%AAs-significado/id1156915968), [iFraldas](https://www.ifraldas.com.br/?p=59813)). O IBGE tem a ferramenta gratuita Nomes no Brasil. Significado e popularidade sozinhos **não se vendem**: já são de graça.
- **Pago e caro:** consulta humana (R$ 500 no Personare) e infoprodutos de numeróloga na Hotmart.
- **Espaço que sobra:** um relatório automático, barato, sobre **os nomes que o casal já está considerando, junto com o sobrenome deles**, com veredito comparativo e entregue em minutos. O valor que se vende é "ajudar a decidir" e "evitar arrependimento" (combinação ruim com o sobrenome, iniciais estranhas, nome que vai ter cinco na mesma sala), não a lista de significados.

### Vantagem que já temos
- Funil de relatório barato com prévia grátis, e-mail obrigatório, Pix via Asaas, oferta de saída, pixel Meta e painel por anúncio/idade/região, tudo em Cloudflare Workers + D1 (fonte: `agencia/negocios/astroia/0-briefing.md`). Dá para clonar o funil e trocar o produto.
- `lib/name-numerology.ts` já calcula alma, personalidade e expressão **só com as letras do nome** (tabela pitagórica). Ressalvas reais do código:
  - destino, maturidade, desafio e dias de força dependem da data de nascimento, que o bebê ainda não tem. Ou usamos só os números do nome, ou a data prevista do parto (que é dado de gestação, ver Riscos).
  - os textos falam com "você" adulto ("o seu nome vibra..."). Precisa reescrever para falar do bebê e comparar opções.
- **O que não temos e precisa ser construído:** base de significado e origem confiável (sugestão: curar à mão os ~500 nomes mais registrados, que cobrem boa parte dos pedidos, e marcar o resto como "significado não confirmado" em vez de deixar uma IA inventar), regras de sonoridade (sílabas, rima e repetição de som com o sobrenome, iniciais) e popularidade (IBGE).
- Talvez parte do público do AstroIA esteja nessa fase (quem faz o mapa de um filho, o produto "kid"). **[hipótese]** Não dá para reaproveitar a lista de e-mails numa marca separada sem base legal clara na LGPD; o reaproveitamento é de operação e código, não de público.

### Economia
Tudo abaixo é **estimativa**. A melhor referência que existe é o custo por venda real do AstroIA, que não está no briefing ([PREENCHER] lá).

- **Ticket:** entrada R$ 24,90 **[hipótese]**. Upsells possíveis: arte do nome em PDF para imprimir (R$ 9,90-14,90), sugestões de nomes novos que combinam com o sobrenome (R$ 9,90), oferta de saída nos moldes do AstroIA. Com 25-35% de aceite em um upsell de ~R$ 12, o **ticket médio provável fica em R$ 28-30** **[hipótese]**.
- **Custo de mídia no Meta:** não há dado oficial por nicho. Blogs de agência brasileiros dão CPM de R$ 15-40 para campanha de vendas com público frio em 2026 ([ViniEnsina](https://viniensina.com.br/cpm-medio-meta-ads-brasil-2026/), [Trafius](https://trafius.com.br/blog/cpm-medio-facebook-ads-brasil-2026)). Conta de exemplo **[hipótese]**: CPM R$ 25, CTR de 1,2% dá cerca de R$ 2,10 por clique; se 4% dos cliques compram, o custo por venda fica em ~R$ 52; se 8%, ~R$ 26.
- **Margem:** taxa do Pix no Asaas, Workers e e-mail somam poucos reais por venda **[hipótese, conferir a tarifa atual da conta]**. Então a conta fecha **só se o custo por venda ficar abaixo de ~R$ 22-25** com ticket médio de R$ 28-30. Com custo de R$ 40-50, cada venda dá prejuízo.
- **Recorrência:** quase nenhuma. É uma compra por gestação, numa janela de poucos meses. Dá para esticar com pós-compra: arte do nome, "mapa do bebê" quando nascer (aí ele tem data, e o AstroIA tem o produto kid), lembrancinha e convite. Mas isso é venda casada no tempo, não assinatura.
- **Indicação: é o ponto mais forte.** O nome é decidido em grupo (casal, avós, amigos). Um link grátis de "vote no nome" para mandar à família, com o comparativo resumido, faz cada comprador levar o produto para várias pessoas, e vários deles estão na mesma fase de vida. **[hipótese]** É isso que pode baixar o custo por venda abaixo do que o Meta sozinho entrega.

**Veredito econômico:** só se paga se o custo por venda for parecido com o melhor do AstroIA e a indicação funcionar. Sem as duas coisas, é um produto de margem fina e sem recompra.

### Riscos
- **Política de anúncios da Meta:**
  - A regra de atributos pessoais proíbe anúncio que afirme ou sugira algo sobre quem vê ([Meta Advertising Standards](https://transparency.meta.com/policies/ad-standards/objectionable-content/personal-attributes)). "Você está grávida?" ou "Mamãe de primeira viagem, ..." correm risco de reprovação. Escreva sobre o produto: "Em dúvida entre dois nomes? Veja qual combina com o sobrenome".
  - Em 2022 a Meta removeu as opções de segmentação ligadas a temas sensíveis de saúde ([Meta for Developers](https://developers.facebook.com/blog/post/2021/12/08/updating-metas-detailed-targeting-options/)). Guias de terceiros de 2026 ainda listam "pais esperando bebê" e "pais de recém-nascidos" como dados demográficos ou eventos da vida, mas dizem que no Advantage+ isso é só sugestão ([SocialRails](https://socialrails.com/blog/facebook-target-audience-guide), [MHI](https://mhigrowthengine.com/blog/meta-ads-for-baby-kids-brands/)). **Não confirmei na documentação oficial.** Conferir no Gerenciador antes do teste.
  - **Risco maior:** desde 2025 a Meta limita eventos de conversão (compra, lead) para anunciantes que ela classifica como saúde e bem-estar, e fertilidade está entre os afetados ([Search Engine Land](https://searchengineland.com/meta-ads-restrictions-health-wellness-campaigns-453094), [Triple Whale](https://www.triplewhale.com/blog/meta-health-and-wellness-brands)). Fonte de fornecedor, não da Meta. Se o site falar em "gestação", "semanas de gravidez" ou "data prevista do parto", ele pode ser classificado assim e o pixel perde o evento de compra, que é o que faz o funil otimizar. Como evitar: posicionar o site como produto de **nomes**, não de gravidez, e não mandar dados de gestação no pixel.
  - Há relato de anunciante de produto para gestante bloqueado pela Meta por usar a palavra "gravidez" ([The Independent via AOL](https://www.aol.com/articles/made-us-feel-pregnancy-bad-142419962.html)).
- **Legais (LGPD e CDC):**
  - Dado de saúde é dado sensível pela LGPD (art. 11), e o §4 limita o uso comercial ([Serpro](https://serpro.gov.br/lgpd/menu/protecao-de-dados/dados-sensiveis-lgpd)). Saber que a pessoa está grávida pode ser dado de saúde. **Não pedir data prevista do parto nem semana de gestação**: pedir só os nomes, o sobrenome e o e-mail. Público só 18+.
  - Direito de arrependimento de 7 dias em compra online (CDC, art. 49): precisa de política de reembolso simples.
  - Numerologia não tem base científica. Nada de prometer que o nome "dá sorte", "traz sucesso" ou "define o destino" do filho. Apresentar como curiosidade e tradição, ao lado de critérios objetivos (som, popularidade, iniciais).
- **Reputação:** errar o significado ou a origem de um nome que o casal ama é o pior cenário (dá print, reclamação e pedido de reembolso). Por isso a base de significados precisa ser curada, e o que não estiver confirmado deve aparecer como "não confirmado".
- **Operacionais:** criar a base de significados e as regras de sonoridade é o trabalho mais pesado (estimativa de 3 a 5 dias). Marca, domínio, conta de anúncio e pixel novos começam sem histórico de aprendizado.

### Teste mínimo (1 semana)
**O que montar (3-4 dias de dev, reaproveitando o funil do AstroIA):**
1. Domínio e página simples de marca nova: formulário com sobrenome, até 4 nomes e e-mail.
2. Prévia grátis de 1 nome: numerologia do nome (só letras), sonoridade com o sobrenome e popularidade. O significado aparece só nos nomes que estiverem na base curada (top ~300 para o teste).
3. Relatório completo por R$ 24,90 no Pix (Asaas) e um upsell de arte em PDF por R$ 12,90. No teste, a arte pode ser entregue em até 24h, feita à mão com um modelo, para não construir antes de saber se vende.
4. Link grátis "vote no nome" para compartilhar, com rastreamento de quantas visitas e prévias novas cada link gera.
5. Pixel só com eventos genéricos (Lead, Purchase), sem nenhum dado de gestação.

**Verba:** R$ 1.000 em 7 dias (cerca de R$ 140/dia), 3-4 criativos com ângulos diferentes ("em dúvida entre dois nomes", "combina com o sobrenome?", "o casal não concorda"), público amplo 18-40 + uma variação com "pais esperando bebê", se a opção existir.

**Números que decidem (olhar no dia 7):**
- **Seguir:** custo por venda ≤ R$ 25 **e** ticket médio ≥ R$ 27, **ou** custo por venda ≤ R$ 30 com pelo menos 15% dos compradores gerando uma prévia nova pelo link de voto.
- **Ajustar por mais 1 semana (mesma verba):** custo por venda entre R$ 25 e R$ 40, com prévia→compra ≥ 5% (o problema é o anúncio, não o produto).
- **Parar:** custo por venda > R$ 40, **ou** prévia→compra < 3%, **ou** custo por prévia (lead) > R$ 4.
- **Sinal de alerta de plataforma:** se a Meta marcar a conta como saúde e bem-estar ou bloquear o evento Purchase, pare e reavalie antes de colocar mais verba.

### Nota: 5/10 (potencial de lucro)
Público grande e renovado todo ano, dor real (o casal não decide), concorrentes pagos caros ou artesanais e funil que já sabemos operar. Mas o ticket é baixo, não há recompra, o que é grátis (significado, ranking) é abundante e existe risco real de a Meta limitar a otimização por ser um público "de gravidez". O lucro depende de duas hipóteses não provadas: custo por venda igual ao do AstroIA e o laço de indicação ("vote no nome") funcionar. Vale o teste de R$ 1.000 porque é barato e reaproveita quase tudo, mas a expectativa é de um negócio pequeno, não de algo que substitua o AstroIA.


---

### `agencia/ideias/relatorio-presente.md`

## Ideia: relatório personalizado para dar de presente

_Avaliado em: 2026-12-17 pelo validador-negocio. Foco: potencial de lucro. Marca separada do AstroIA._
_Legenda: **[FATO]** veio de fonte citada; **[HIPÓTESE]** é estimativa nossa, a confirmar no teste._

### A ideia em uma frase
Para quem quer dar um presente emocional, rápido e barato (namorado(a), mãe, pai, amigo), um livreto digital personalizado sobre a pessoa querida (o céu do dia em que ela nasceu, significado do nome, uma carta personalizada), entregue por link e PDF em minutos; ganha dinheiro com venda avulsa de R$ 19,90 a 39,90 por Pix e upsells (pacote para várias pessoas, vídeo, versão impressa).

### Demanda (sinais reais)
- **Datas de presente são enormes no e-commerce brasileiro.** [FATO] Dia dos Namorados 2026: projeção da Abiacom de R$ 10,26 bi e mais de 18 milhões de pedidos no e-commerce ([abcdoabc](https://abcdoabc.com.br/dia-dos-namorados-e-commerce-movimenta-10bi/)); na Nuvemshop, 682,5 mil pedidos (+40,5% sobre 2025), cerca de 25% do faturamento do mês, Pix em 49,9% dos pedidos ([Nuvemshop Radar jun/2026](https://www.nuvemshop.com.br/radar-ecommerce-d2c/2026/junho)). Dia das Mães 2026: projeção de cerca de R$ 11,06 bi no e-commerce ([nossomeio](https://nossomeio.com.br/e-commerce-deve-movimentar-r-1106-bilhoes-no-dia-das-maes-de-2026/)); pedidos online +11%, para 53,5 milhões, com ticket médio em queda ([Forbes](https://forbes.com.br/forbes-money/2026/05/varejo-online-tem-queda-de-33-no-faturamento-do-dia-das-maes-diz-pesquisa/)). A queda do ticket favorece presente barato.
- **A compra é de última hora.** [FATO] Segundo o Google, quase metade dos consumidores pesquisa presente de Namorados entre 15 dias e uma semana antes da data ([Think with Google 2024](https://business.google.com/br/think/consumer-insights/consumo-dia-dos-namorados-2024/)). Produto digital não depende de frete, então funciona até no próprio dia.
- **Busca por "presente personalizado" em alta.** [FATO, fonte interessada] Estudo da Dimona (fabricante de camisetas) aponta +83,3% nas buscas por "presente personalizado" no Google Brasil em 2025, com mais interesse na faixa de 35 a 44 anos ([Bem Paraná](https://www.bemparana.com.br/consumidor/camisetas-personalizadas-lideram-ranking-de-presentes/)).
- **Já existe gente vendendo presente digital personalizado no Brasil.** [FATO]
  - LovePanda: site de presente para casal ou amigos (fotos, música, contador, "retrospectiva" no estilo Wrapped), pagamento único a partir de US$ 4,90 e "menos de R$ 20" nas páginas em português ([LovePanda, comparativo](https://lovepanda.com.br/blog/best-digital-gift-website); [LovePanda, grátis x pago](https://lovepanda.com.br/blog/how-to-create-free-digital-gift)).
  - Cisne Love na Hotmart: página animada de presente entregue por link ou QR Code ([Hotmart](https://hotmart.com/pt-br/marketplace/produtos/presente-dia-dos-namorados-cisne-love/N105866262Q)); preço não visível na busca.
  - PDFs personalizados de casal na Hotmart ("Te Amo com Todas as Minhas Emoções", "Nosso Amor é Pura Adrenalina") e "Kit Mãe Presente" ([Hotmart 1](https://hotmart.com/pt-br/marketplace/produtos/te-amo-com-todas-as-minhas-emocoes/H99673667I), [Hotmart 2](https://hotmart.com/pt-br/marketplace/produtos/kit-mae-presente/Q105967248S)).
  - Quadro "mapa das estrelas" do dia (Nosso Céu): de R$ 75 a R$ 389 em 2023 ([Olhar Digital, nov/2023](https://olhardigital.com.br/2023/11/17/dicas-e-tutoriais/5-ideias-de-presente-para-quem-ama-o-espaco/)). Mostra que "o céu do dia" já é um presente que se vende, em versão física e cara.
  - Lá fora: livros de aniversário com capas de jornal do dia (NYT/WSJ) ([Uncommon Goods](https://www.uncommongoods.com/product/new-york-times-custom-birthday-book)); crônica de aniversário sob encomenda na Fiverr por até US$ 50 ([Fiverr](https://br.fiverr.com/myprofessional/create-a-birthday-chronicle-for-your-loved-ones--2)).
- **Relatos de faturamento (não verificados, do próprio criador).** [FATO sobre o relato, não sobre o número] Um desenvolvedor diz que uma ferramenta de página para surpreender a namorada fez cerca de R$ 50 mil em 40 dias, puxada por TikTok orgânico; outro relato cita R$ 75 mil do site "loveyuu" ([TabNews 1](https://www.tabnews.com.br/andreeliasdev/faturei-50k-com-meu-produto-para-surpreender-minha-namorada), [TabNews 2](https://www.tabnews.com.br/andreeliasdev/como-usei-o-tiktok-para-faturar-58k-com-meu-produto-saas)). Não consegui abrir as páginas para conferir os detalhes (domínio bloqueado nesta sessão).
- **O que não achei:** volume de buscas por "presente digital" no Brasil (sem Google Trends aqui) nem um benchmark confiável de custo por venda para esse produto.
- **Sinal que já temos em casa (a checar):** o AstroIA já tem a oferta de saída "de presente" e o mapa do casal. A taxa de aceite dessa oferta e as vendas do casal perto de 12/06/2026 no `/painel` são a melhor prova de demanda que podemos ter, e não custam nada. [PREENCHER pelo dono/analista-dados]

### Concorrência e o espaço que sobra
- **O que está lotado:** "página do casal" com fotos, música e contador (LovePanda, Cisne Love, loveyuu e vários clones de desenvolvedores). Barreira de entrada baixa, preço já caiu para perto de R$ 20 ou menos.
- **Onde sobra espaço:**
  1. **Presente para quem não é o par:** mãe, pai, avó, amigo. Os concorrentes de página digital são quase todos de casal. Isso amplia o calendário (Mães em maio, Pais em agosto, aniversários o ano todo).
  2. **Conteúdo que a pessoa não precisa montar:** os concorrentes pedem fotos e textos do comprador (dá trabalho). Aqui o comprador digita nome, data e cidade e recebe algo pronto, com o céu real do dia calculado. Menos esforço = mais compra por impulso.
  3. **O "céu do dia" digital e barato:** o quadro físico custa a partir de R$ 75 ([Olhar Digital](https://olhardigital.com.br/2023/11/17/dicas-e-tutoriais/5-ideias-de-presente-para-quem-ama-o-espaco/)); a versão digital a R$ 29,90, mais o livreto, é uma escada de preço natural (o impresso vira upsell).
- **O que não dá para fazer:** usar capas ou manchetes de jornais reais (direito autoral). "O que acontecia no mundo" precisa vir de fatos públicos (ex.: dados abertos), checados.

### Vantagem que já temos
- Funil de relatório personalizado barato com prévia grátis, Pix via Asaas, oferta de saída "de presente", Pixel Meta com Lead/AddToCart e painel por anúncio, região e idade (ver `agencia/negocios/astroia/0-briefing.md`).
- Motor astronômico pronto (cálculo do céu por data e local) e geração de PDF sob demanda: é exatamente o miolo do produto.
- Stack Cloudflare Workers + D1: custo de servidor por venda perto de zero. [HIPÓTESE: confirmar o custo de IA por livreto se a carta for gerada por modelo]
- Experiência com criativo de casal no Meta.
- **O que não temos:** marca nova sem prova social, sem lista e sem histórico de pixel; e nenhum dado próprio de custo por venda fora do nicho astrologia.

### Economia
**Ticket médio [HIPÓTESE]**
| Item | Preço | Aceite suposto | Receita por venda |
|---|---|---|---|
| Livreto digital (entrada) | R$ 29,90 | 100% | R$ 29,90 |
| Pacote "mais 2 pessoas" (oferta de saída/upsell) | + R$ 19,90 | 20% | R$ 3,98 |
| Vídeo animado para enviar no WhatsApp | + R$ 14,90 | 10% | R$ 1,49 |
| **Ticket médio estimado** | | | **cerca de R$ 35** |

A versão impressa fica fora do teste: exige gráfica, frete e atendimento, e mata a vantagem de entrega imediata. Entra só depois, com parceiro de impressão sob demanda.

**Custos variáveis por venda [HIPÓTESE]:** taxa do Pix no Asaas (conferir o contrato atual) + IA e infraestrutura, estimados em R$ 2 a 3 no total. Sobra cerca de R$ 32 para pagar o anúncio e dar lucro.

**Custo por venda no Meta (o número que decide tudo):**
- Não há benchmark confiável para o Brasil. [FATO] As fontes divergem: CPC de e-commerce de R$ 2,80 a 6,50 projetado para 2026 ([Trafius](https://trafius.com.br/blog/cpc-medio-no-meta-ads-em-2026-por-segmento)); R$ 3,00 de CPC e R$ 51 de CPM em set/2024 ([Shopify BR](https://www.shopify.com/br/blog/quanto-custa-anunciar-no-facebook)); CPM médio no Brasil de cerca de US$ 3,46 segundo a Superads ([Superads](https://www.superads.ai/facebook-ads-costs/cpm-cost-per-mille/brazil)). A média global de custo por compra em e-commerce (US$ 38) ([influee](https://influee.co/br/blog/how-much-do-facebook-ads-cost)) é de produto caro e não serve aqui. Os custos sobem no Natal ([Superads](https://www.superads.ai/facebook-ads-insights/cost-per-purchase/brazil)).
- Conta de cenário [HIPÓTESE]: com clique a R$ 1,50 e 3% de quem clica comprando, a venda sai a R$ 50 (prejuízo). Com clique a R$ 1,00 e 5% comprando, sai a R$ 20 (lucro de cerca de R$ 12 por venda). Só um funil com prévia grátis forte e criativo emocional chega ao segundo cenário. **A melhor referência é o custo por venda real do AstroIA** [PREENCHER], porque é o mesmo tipo de funil.
- **Pontos de corte:** equilíbrio com custo por venda de cerca de R$ 32; lucro saudável (cerca de 40% de margem) com custo por venda de até R$ 20.

**Sazonalidade (o problema central) [FATO + HIPÓTESE]:**
- A compra se concentra de 1 a 2 semanas antes da data ([Think with Google](https://business.google.com/br/think/consumer-insights/consumo-dia-dos-namorados-2024/)). Picos reais: Dia das Mães (maio), Namorados (12/06), Pais (agosto), Natal (dezembro). Cerca de 4 picos de 2 semanas = **8 semanas fortes por ano** [HIPÓTESE].
- Fora disso, só aniversários (o ano todo, mas sem urgência coletiva) e datas menores (amigo, avós, aniversário de namoro). A pergunta de lucro é: **o custo por venda fora de pico fica abaixo de R$ 32?** Se não ficar, o negócio funciona como "campanha sazonal" (liga e desliga 4 vezes por ano), lucrativo mas pequeno e irregular.
- Ordem de grandeza [HIPÓTESE, só ilustrativa]: 300 vendas por pico × R$ 12 de lucro = R$ 3.600 por pico, cerca de R$ 15 mil por ano só com picos. Vira negócio relevante se escalar para milhares de vendas por pico ou se aniversários pagarem a conta fora dos picos.

**Fecha a conta?** Fecha nos picos se o funil repetir a eficiência do AstroIA. Fora dos picos, não sabemos: é isso que o teste precisa responder.

### Riscos
- **Legal (LGPD), dados de terceiros:** o comprador informa nome, data e local de nascimento de outra pessoa, que não consentiu. Data de nascimento não é dado sensível, mas o tratamento precisa de base legal (provavelmente legítimo interesse, com avaliação documentada) e de minimização: pedir só o necessário (hora opcional), usar só para gerar o presente, link privado sem indexação, apagar depois de um prazo, não usar para marketing ao presenteado e permitir pedido de exclusão. Consultar o guia da ANPD sobre legítimo interesse (2024). A carta escrita pelo comprador pode conter dados sensíveis: não reaproveitar. [FATO sobre a regra geral: [jus.com.br](https://jus.com.br/artigos/92927/legitimo-interesse-lgpd)]
- **Plataforma (Meta):** a regra de atributos pessoais proíbe anúncios que afirmem ou sugiram atributos de quem vê ("você é de touro", "você está solteiro") ([Meta, Padrões de Publicidade](https://transparency.meta.com/pt-br/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/)). O ângulo de presente ("para ela", "para sua mãe") é naturalmente mais seguro que o do AstroIA. Conta de anúncios nova sem histórico tende a ter custo maior no começo; usar a estrutura (Business Manager) já madura, com pixel novo para a marca nova.
- **Reputação/qualidade:** fato histórico errado ("o que acontecia no mundo") num presente emocional gera reclamação e reembolso. No teste, usar só conteúdo calculável ou curado (céu, fase da lua, significado do nome, carta). Astrologia sem promessas (regra do AstroIA vale aqui).
- **Concorrência e cópia:** barreira de entrada baixa. Outros desenvolvedores já fazem páginas de casal; se der certo, aparecem clones em semanas. A defesa é velocidade, criativo e público além de casais.
- **Operacional:** pico concentrado = suporte concentrado (Pix que não confirmou, PDF que não chegou) nas 48 horas antes da data. Entrega tem que ser automática e testada antes do pico.
- **Canibalização:** baixa (marca e promessa diferentes), mas o mapa do casal do AstroIA disputa o mesmo comprador em junho.

### Teste mínimo (até 1 semana)
Hoje é 17/12/2026. O Natal está a 8 dias e as lojas físicas e de frete já estão fechando prazos: **"presente de última hora que chega em 5 minutos"** é um ângulo real agora. O próximo grande pico é Namorados (12/06/2027), com Mães em maio antes.

**Passo 0 (grátis, hoje):** puxar do `/painel` do AstroIA a taxa de aceite da oferta "de presente" e o custo por venda do anúncio do casal. Se o "de presente" quase não sai, é sinal fraco antes de gastar.

**Passo 1, de 18 a 20/12 (montagem, reaproveitando código):**
- Página de vendas da marca nova com prévia grátis: comprador digita nome, data e cidade da pessoa e vê a capa do livreto com o céu do dia. Compra por Pix (Asaas), entrega por link e PDF.
- MVP do livreto: céu do dia + fase da lua + significado do nome + carta (modelo com o nome do comprador). Sem "fatos do mundo" e sem impresso.
- Oferta de saída: "mais 2 pessoas por R$ 19,90" (já temos a mecânica).
- Se não der para entregar o produto real em 48 horas, fazer pré-venda com entrega garantida até 23/12, ou só lista de espera (sinal mais fraco).

**Passo 2, de 21 a 24/12 (tráfego):** R$ 150 por dia por 4 dias = **R$ 600**, 3 a 4 criativos (mãe, par, amigo/amigo secreto, "chega em 5 minutos"). Atenção: o custo do Natal é inflado, então um resultado ruim agora não condena a ideia, mas um bom é sinal forte.

**Números que decidem:**
- **Seguir (preparar Mães e Namorados):** custo por venda de até R$ 20, ou até R$ 32 com taxa de quem vê a prévia e compra acima de 8%.
- **Ajustar uma rodada (em janeiro, com aniversário como ângulo, mais R$ 600):** custo por venda entre R$ 20 e 45.
- **Parar:** custo por venda acima de R$ 45, ou CTR abaixo de 1% em todos os criativos, ou menos de 5 vendas com R$ 600.
- Medir também: qual público (mãe, par, amigo) vende mais barato e o aceite do pacote "mais 2 pessoas" (meta de 15% ou mais).

**Teste de fora de pico (obrigatório antes de investir de verdade):** em janeiro de 2027, R$ 600 em 5 dias com o ângulo "aniversário". É esse número que diz se existe negócio o ano todo ou só campanhas sazonais.

### Nota: 6/10
Demanda real e comprovada por concorrentes e pelo tamanho das datas; nosso código e funil cortam o custo de testar quase a zero e ainda dão uma diferença clara (presente pronto, para mãe, pai e amigo, não só para casais). Perde pontos no lucro: ticket baixo, barreira de entrada baixa com concorrentes a cerca de R$ 20, sazonalidade forte (cerca de 8 semanas boas por ano) e nenhum benchmark de custo por venda fora do nosso próprio painel. Vale o teste barato; não vale construir marca e produto completos antes dele.


---

