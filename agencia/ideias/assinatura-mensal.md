# Ideia: assinatura mensal "Seu mês no seu mapa"

_Avaliação do validador em 2026-12-17. A pesquisa foi feita só com busca na web: as páginas de revenuecat.com, personare.com.br e tabnews.com.br não abriram porque o ambiente bloqueia esses sites. Por isso, os números dessas fontes vêm dos trechos que a busca mostrou e precisam ser conferidos na página original. Onde está escrito **[estimativa]**, o número é uma suposição nossa, não um dado._

## A ideia em uma frase
Para quem já se interessa por astrologia e autoconhecimento: todo mês a pessoa recebe por e-mail (e, se quiser, pelo WhatsApp oficial) a leitura do mês calculada pelo próprio mapa, com trânsitos, dias favoráveis e temas, mais um conteúdo curto por semana. Cobrança recorrente de R$ 9,90 a 19,90 por mês. Pode ser marca nova (rota A) ou oferta de recorrência para quem compra o mapa no AstroIA (rota B).

## Demanda (sinais reais, com fonte)
- **Brasil, faixa de preço confirmada:** o Astrolink (app brasileiro da Esapiens) vende "Assinatura Mensal R$ 19,90" e "Premium Semestral R$ 71,90" na App Store do Brasil ([App Store BR](https://apps.apple.com/br/app/astrolink-mapa-astral/id1598327566)). Ou seja, já existe gente pagando essa faixa por astrologia recorrente no país.
- **Brasil, mercado aquecido:** o Correio Braziliense chama os apps de astrologia de "febre" no país em 2026, mas não dá números ([Correio Braziliense](https://www.correiobraziliense.com.br/aqui/?p=36691)).
- **Personare:** a recorrência que a Personare vende é com astrólogo humano: acompanhamento lunar a R$ 450/mês, com 25% de desconto sobre a consulta avulsa de R$ 600 ([Personare](https://www.personare.com.br/servicos/produto/assinatura-de-acompanhamento-lunar-mensal/)). O horóscopo personalizado deles é grátis, e as "ferramentas premium do Horóscopo" do Clube aparecem como "em breve" ([Clube Personare](https://personare.com.br/clube/)). Isso mostra que existe procura por acompanhamento mensal. Também mostra que o maior site do nicho entrega de graça o horóscopo personalizado básico. Essa é a referência que o cliente tem.
- **Fora do Brasil:** CHANI cobra US$ 11,99/mês ou US$ 107,99/ano (fonte secundária: [Adapty](https://adapty.io/paywall-library/chani/)). Nebula aparece com preços que não batem entre si: US$ 7,99/semana, US$ 11,99 a 24,99/mês, US$ 49,99/ano ([App Store](https://apps.apple.com/app/id1459969523), [Republic World](https://www.republicworld.com/initiatives/nebula-app-review-2026-features-cost-and-who-its-for-2026-09-16-137105)). O app "Horóscopo: Mapa Astral & Tarot" cobra US$ 12,99/mês e vende "Horóscopo para 2026 – 1 mês" a R$ 54,99 ([App Store BR](https://apps.apple.com/BR/app/id909048916)). A Astrodienst cobra 12,90 USD/EUR por ano ([astro.com](https://www.astro.com/prod/pr_astroplus_p.htm)).
- **Tamanho do mercado:** as estimativas variam de US$ 1,16 bi a US$ 4,7 bi em 2025, conforme a consultoria, e a metodologia é fraca ([apanhado de fontes](https://statista.com/topics/12325/horoscope-and-astrology-apps)). Não use esses números para decidir.
- **No nosso próprio briefing:** a pergunta "Vale criar recorrência (ex.: previsão mensal por assinatura)?" já está em aberto, e a oferta v2 aposta justamente no tema "12 meses", o que indica interesse pelo "o que vem por aí".

**Leitura:** a demanda existe e a faixa de R$ 19,90/mês já é praticada no Brasil. Falta o dado mais importante, que só um teste dá: quantos dos **nossos** compradores pagam de novo.

## Concorrência e o espaço que sobra
- **Apps (Astrolink, Nebula, CHANI, Co-Star):** a pessoa precisa instalar e abrir o app. Para a maioria deles a receita vem da App Store, que fica com parte da venda. Nós entregaríamos no e-mail e no WhatsApp, sem app, com Pix e cartão direto, sem a taxa das lojas.
- **Personare:** é a referência em conteúdo e dá o horóscopo personalizado de graça. Não dá para concorrer com "horóscopo personalizado" genérico. O espaço que sobra é um **resumo pronto do mês**, curto, no tom pessoal do AstroIA (com o primeiro nome), chegando sozinho no dia 1º, sem a pessoa precisar ir buscar.
- **O concorrente mais perigoso somos nós mesmos:** o mapa pago já entrega os 12 meses (`PremiumMonth` com tema, dica e marcações de amor, sorte, energia e aniversário). Se a assinatura repetir isso, o cliente sente que está pagando duas vezes pela mesma coisa. Ela precisa entregar o que o mapa estático não tem: trânsitos do momento calculados para cada mês, dias favoráveis com data, fases da Lua e um conteúdo por semana.

## Vantagem que já temos
- **Motor pronto em `lib/`:** `astro-analysis.ts` já calcula os trânsitos de agora contra o mapa natal (planetas e aspectos com orbe de até 3°, os 4 destaques mais fortes, fase da Lua), além de Vênus e Marte em 4 datas de cada mês e Júpiter no meio do mês, para 12 meses (`buildMonthSky`). `premium-reading.ts` monta o tema de cada mês e o Ano Pessoal. Hoje o cálculo dos trânsitos usa a data de hoje (`new Date()`). Para gerar "o mês que vem", essa data precisa virar um parâmetro, e as datas exatas dos aspectos precisam ser calculadas para virar "dias favoráveis". É trabalho pequeno.
- **Envio:** `report-email.ts` já monta e-mails e `marketing-leads.ts` já tem descadastro. Com Workers + D1, dá para agendar o envio do mês (Cron Triggers) sem servidor próprio.
- **Público e dados:** os compradores já deram data, hora e local de nascimento, então não há atrito de cadastro. Também há os leads do mapa grátis com e-mail.
- **Funil e medição:** painel com funil por anúncio, Pixel e CAPI.
- **Pagamento:** o Asaas tem assinatura recorrente com cartão (`POST /v3/subscriptions`, `billingType=CREDIT_CARD`, `cycle=MONTHLY`): o cartão é validado na criação e cobrado sozinho todo mês ([docs Asaas](https://docs.asaas.com/docs/criando-assinatura-com-cartao-de-credito), [FAQ](https://docs.asaas.com/docs/faq-assinaturas)). Também existe o **Pix Automático**, em que a pessoa autoriza uma vez e o débito acontece todo mês, com o consentimento dado no primeiro pagamento ("Jornada 3"). Não é a mesma coisa que uma assinatura com `billingType=PIX`: nessa, o Asaas gera um Pix novo todo mês e a pessoa precisa pagar à mão ([Pix Automático](https://docs.asaas.com/docs/pix-automatico), [diferença](https://docs.asaas.com/docs/diferen%C3%A7a-entre-pix-autom%C3%A1tico-e-assinaturas)). Segundo a documentação, a oferta automática de Pix Automático dentro de assinaturas foi liberada em 29/10/2026 para contas elegíveis e não funciona em assinaturas com desconto ([docs](https://docs.asaas.com/docs/oferta-automática-de-pix-automático-em-assinaturas-via-api)). **Conferir se a nossa conta é elegível.**

## Economia

### Custo por cobrança (tabela padrão do Asaas, pode ser diferente no nosso contrato)
- Cartão à vista: 2,99% + R$ 0,49. Pix ou boleto recebido: R$ 1,99. Nos 3 primeiros meses, a promoção cai para 1,99% + R$ 0,49 e R$ 0,99 ([Asaas preços](https://www.asaas.com/precos-e-taxas), [comparativo out/2026](https://quasa.io/pt/media/asaas-ou-iugu-tarifa-publicada-vence-ate-o-volume-pedir-proposta)). A tarifa específica do Pix Automático não foi confirmada.
- WhatsApp oficial: a Meta cobra por mensagem entregue, pelo país de quem recebe. No Brasil, um modelo de marketing custa cerca de US$ 0,0625 (cerca de R$ 0,32 a 0,34) e um de utilidade cerca de US$ 0,0068 (cerca de R$ 0,035), segundo agregadores que citam a tabela em vigor desde 01/10/2026 ([AiSensy](https://m.aisensy.com/blog/pt/preco-api-whatsapp/), [SleekFlow](https://help.sleekflow.io/pt_BR/whatsapp/pricing)). Não conseguimos confirmar na tabela oficial da Meta. **Quem decide a categoria é a Meta, não nós:** conteúdo que a pessoa assinou pode acabar classificado como marketing.
- Imposto: cerca de 6% do faturamento **[estimativa, faixa inicial do Simples Anexo III; confirmar com o contador]**.
- Geração: perto de zero, porque o texto sai do nosso motor de regras. Se usarmos IA para redigir, são centavos por leitura **[estimativa]**.

### Receita líquida por assinante por mês, com preço de R$ 14,90 [estimativa]
| Item | Só e-mail, cartão | E-mail + 5 mensagens de marketing no WhatsApp, cartão | Só e-mail, Pix (R$ 1,99) |
|---|---|---|---|
| Preço | 14,90 | 14,90 | 14,90 |
| Tarifa Asaas | -0,94 | -0,94 | -1,99 |
| Imposto (~6%) | -0,89 | -0,89 | -0,89 |
| WhatsApp | 0 | -1,65 | 0 |
| E-mail e infraestrutura | -0,20 | -0,20 | -0,20 |
| **Líquido** | **~12,90** | **~11,20** | **~11,80** |

A R$ 9,90, o líquido no cartão cai para cerca de R$ 8,20. Nessa faixa, o WhatsApp semanal come 20% da receita. **Recomendação: o e-mail entrega tudo e o WhatsApp leva só 1 aviso por mês.**

### Churn (quantos cancelam por mês)
- **Dado:** no relatório 2026 da RevenueCat sobre apps de assinatura, a mediana de **primeira renovação** de planos mensais vai de 42% a 61% conforme a categoria. **Social & Lifestyle tem a pior, 42%**. Nos planos mensais, a retenção depois de 12 meses é de 10,8% nos apps baratos e 6,1% nos caros ([RevenueCat SOSA 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/), [renovação por categoria](https://www.revenuecat.com/blog/average-subscription-renewal-rates-by-app-category/)). Os números vêm dos trechos da busca, porque a página não abriu aqui.
- **[estimativa]** aplicado a nós: cerca de 55% cancelam antes da 2ª cobrança, e depois disso cerca de 15 a 20% saem por mês. Com Pix sem débito automático (a pessoa paga à mão todo mês), o churn seria bem pior. Por isso, a assinatura só deve existir com cartão ou Pix Automático.

### Valor do cliente ao longo do tempo (LTV) [estimativa]
Meses pagos em média = 1 + 0,45 / churn mensal depois da 1ª renovação.
| Cenário | Churn depois do 1º mês | Meses pagos | LTV líquido (R$ 12,90/mês) |
|---|---|---|---|
| Ruim | 25% | ~2,8 | ~R$ 36 |
| Base | 18% | ~3,5 | ~R$ 45 |
| Bom | 12% | ~4,75 | ~R$ 61 |

### As duas rotas
- **Rota A, marca nova com anúncio frio.** A leitura personalizada precisa da data, hora e local de nascimento, então o funil seria praticamente o mesmo do AstroIA (cadastro → prévia → oferta), só que vendendo um produto de R$ 14,90 que a pessoa ainda não conhece. Com LTV base de cerca de R$ 45, o custo para conquistar cada assinante teria de ficar **abaixo de R$ 15 a 20** para sobrar lucro e recuperar a verba em 2 meses. O custo por venda atual do mapa não está no briefing ([PREENCHER]). Se ele estiver na casa do próprio ticket (R$ 19,90), a rota A não fecha. Além disso, ela duplica marca, Pixel e aprendizado dos anúncios.
- **Rota B, oferta de recorrência no AstroIA.** O custo de conquista é **quase zero**, porque a pessoa já entrou pelo anúncio e já comprou. Cada assinante soma de R$ 36 a 61 líquidos ao valor do comprador, além do mapa. Exemplo **[estimativa]**: com 100 vendas por semana e 8% de adesão, entram cerca de 35 assinantes por mês. Com 3,5 meses de vida média, a base se estabiliza em cerca de 120 assinantes, perto de R$ 1,5 mil líquidos por mês. Ainda mais importante: esse valor extra por comprador **deixa pagar mais caro por venda no anúncio**, e isso faz o negócio todo crescer.
- **Variante mais lucrativa e simples dentro da rota B:** vender o **plano de 12 meses à vista** (por exemplo R$ 59,90 no Pix, entregue todo mês; o Astrolink cobra R$ 71,90 por 6 meses). Ele recebe na hora mais do que o LTV base mensal de cerca de R$ 45, não tem churn nem cobrança que falha e simplifica o cancelamento. Teste os dois lado a lado.

**Conclusão econômica:** a rota B dá mais lucro, com folga. A rota A só faz sentido se o teste mostrar custo por assinante abaixo de R$ 15, o que é improvável para um produto barato e novo vendido com anúncio frio.

## Riscos
- **Churn:** é o risco nº 1. Pelo dado da RevenueCat, mais da metade cancela no primeiro mês. Como reduzir: entregar a primeira leitura no ato (valor imediato), avisar antes de cada cobrança, ter plano anual e um conteúdo semanal que mude de verdade de semana para semana.
- **Canibalização:** o mapa já vende os "12 meses". A assinatura precisa ser claramente outra coisa (datas e trânsitos do mês, Lua, conteúdo semanal), senão desvaloriza a oferta principal e gera pedido de reembolso.
- **Previsão:** a regra do briefing vale aqui. Nada de prometer resultado em amor, dinheiro ou saúde, e "dias favoráveis" tem de ser escrito como tendência e sugestão, nunca como garantia. Anúncios na Meta também não podem citar atributos pessoais da pessoa.
- **WhatsApp:** exige consentimento explícito para receber mensagens, modelos aprovados e risco de bloqueio do número se muita gente denunciar. Não achamos astrologia na lista de proibições da política de mensagens, mas também não conseguimos ler a lista completa de "Regulated Verticals" ([política](https://business.whatsapp.com/policy)). Conferir antes. O custo por mensagem sobe se a Meta classificar o envio como marketing.
- **CDC e cancelamento:** o art. 49 garante arrependimento em 7 dias, com devolução integral, em contratação online ([Serasa](https://www.serasa.com.br/blog/direito-de-arrependimento-prestacao-de-servicos/), [Idec](https://idec.org.br/consultas/dicas-e-direitos/os-direitos-dos-consumidores-que-realizam-compras-pela-internet)). O Decreto do SAC 11.034/2022 (cancelar pelo mesmo canal em que contratou) vale para setores regulados e consta como revogado pelo Decreto 13.135/2026 ([Planalto](https://planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/d11034.htm), [Teletime](https://teletime.com.br/13/10/2026/decreto-atendimento/)). Mesmo assim, **adote como regra da casa**: cancelar em 1 clique pelo link do e-mail, responder "CANCELAR" no WhatsApp, mandar comprovante e avisar antes da renovação. Isso evita Procon, chargeback e Reclame Aqui.
- **Chargeback e reputação:** a cobrança que a pessoa "esqueceu" vira contestação no cartão e reclamação pública. Mitigação: o nome que aparece na fatura deve ser reconhecível e o aviso de renovação deve sair 3 dias antes.
- **Plataforma e pagamento:** confirmar com o Asaas se a conta é elegível ao Pix Automático e se há alguma restrição a esoterismo com cobrança recorrente no cartão.
- **LGPD:** os dados de nascimento passam a ser usados todo mês. A base legal é a execução do contrato, então isso precisa estar nos termos. Quando a pessoa cancelar, apagar os dados ou parar de usá-los, conforme a política.

## Teste mínimo (1 semana, rota B)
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

## Nota: 6/10 (potencial de lucro)
- **Como oferta de recorrência no AstroIA (rota B): 6/10.** O custo de conquista é quase zero, o motor de cálculo já existe e o preço é validado no Brasil (Astrolink, R$ 19,90). Ela aumenta o valor de cada comprador e deixa pagar mais por venda no anúncio. Só não leva nota maior por três motivos: churn alto e documentado para assinatura barata, risco de canibalizar os "12 meses" e receita absoluta modesta, que depende do volume de vendas atual (desconhecido).
- **Como marca nova (rota A): 3/10.** Repete o funil do AstroIA com um ticket menor e churn alto. O LTV base de cerca de R$ 45 exige custo por assinante abaixo de R$ 15 a 20 no anúncio frio, o que é improvável.

## Pendências para o dono
- Vendas por semana e custo por venda atuais (para dimensionar a rota B e descartar a A com número).
- Se a conta Asaas é elegível ao Pix Automático, e as tarifas do nosso contrato.
- Aprovação para enviar e-mail de pré-venda à base de compradores (o consentimento de marketing de cada um precisa estar registrado).
