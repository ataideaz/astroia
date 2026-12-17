# Ideia: relatório de nomes para bebê (marca nova, separada do AstroIA)

_Avaliado em: 2026-12-17 pelo validador. Fatos têm fonte e data; o que é estimativa está marcado como **[hipótese]**._

## A ideia em uma frase
Para gestantes e casais que estão em dúvida entre 2 a 5 nomes, um relatório que analisa cada opção junto com o sobrenome (significado, origem, numerologia, sonoridade, popularidade) e mostra um comparativo para ajudar a decidir; prévia grátis de 1 nome, relatório completo por R$ 19,90-29,90 no Pix, com upsells (arte do nome para imprimir, sugestões de nomes novos).

## Demanda (sinais reais)
- **Tamanho do público:** o Brasil teve cerca de 2,38 milhões de nascimentos em 2024 (IBGE, Estatísticas do Registro Civil, publicado em dez/2025) e 2,45 milhões em 2025, primeira alta depois de seis anos de queda (IBGE, divulgado em dez/2026). Ou seja, perto de 200 mil gestações chegando ao fim por mês, todas precisando de um nome.
  Fontes: [Agência Brasil](https://agenciabrasil.ebc.com.br/geral/noticia/2025-12/numero-de-nascimentos-cai-58-em-2024-sexto-recuo-consecutivo), [CNN Brasil](https://www.cnnbrasil.com.br/nacional/brasil/brasil-registra-queda-no-numero-de-nascimentos-em-2024-diz-ibge/), [Agência Gov](https://agenciagov.ebc.com.br/noticias/202612/numero-de-nascimentos-aumenta-em-2025-apos-seis-anos-de-queda).
- **Gente já vende isso no Brasil:**
  - Personare vende uma consulta de Numerologia do Nome do Bebê por **R$ 500**, feita por WhatsApp, em que os pais mandam as opções de nome completo ([Personare](https://www.personare.com.br/servicos/produto/numerologia-bebe/)). Também tem o "Mapa Infantil" com amostra grátis ([Personare](https://www.personare.com.br/numerologia/mapa-infantil)).
  - Hotmart tem vários produtos de terceiros com essa proposta: "Análise do Nome do Bebê", "Mapa bebê - Escolha do nome", "Numerologia do nome do bebê", com relatório em PDF e às vezes consulta ([1](https://hotmart.com/pt-br/marketplace/produtos/analise-do-nome-do-bebe/W102375078T), [2](https://hotmart.com/pt-br/marketplace/produtos/mapa-bebe-escolha-do-nome/J105954104P), [3](https://hotmart.com/pt-br/marketplace/produtos/numerologia-nome-do-bebe/D93266775Y)). Não consegui abrir as páginas para ver preço e volume de vendas (o domínio está bloqueado nesta sessão).
  - Arte com o nome do bebê vende bem em marketplace: quadros personalizados para o quarto vão de cerca de R$ 34 a R$ 199,90 no Magalu e R$ 162 no Mercado Livre (busca de 2026-12-17; preços mudam) ([Magalu](https://www.magazineluiza.com.br/busca/quadros+bebe), [Mercado Livre](https://www.mercadolivre.com.br/pagina/loveinarte)).
- **Lá fora isso virou serviço caro:** consultores de nome de bebê nos EUA cobram de menos de US$ 100 até milhares; o Nameberry cobra US$ 125 por uma linha direta e US$ 200+ por consulta virtual ([Nameberry](https://nameberry.com/consulting), [Business Insider](https://businessinsider.in/careers/news/parents-pay-me-up-to-700-for-baby-naming-advice-country-and-western-themes-are-hot-right-now-/amp_articleshow/112533566.cms)). O motivo mais citado: o casal não chega a um acordo.
- **Comportamento:** reportagens e guias contam que os pais fazem enquete com família e amigos, listam os finalistas lado a lado com significado e prós e contras, e dizem o nome em voz alta com o sobrenome para testar o som ([Folha Vitória](https://www.folhavitoria.com.br/geral/vai-escolher-o-nome-do-baby-anote-dicas-importantes-antes-de-decidir/), [Catraca Livre](https://catracalivre.com.br/noticias/o-combo-de-sucesso-para-escolher-o-nome-do-bebe-que-combina-com-o-sobrenome-e-evita-confusoes/)). É exatamente o que o relatório faz, só que pronto.
- **O que falta:** não consegui o volume de buscas no Google Trends nem no Planejador de Palavras-chave (sem acesso nesta sessão). Antes de gastar, vale olhar no Trends "nome de bebê", "significado do nome" e "numerologia nome bebê", região Brasil.

## Concorrência e o espaço que sobra
- **Grátis e abundante:** sites e apps de significado de nomes (ex.: "Nomes de Bebês: Significado", com 46 mil nomes; Namefy, com ranking do IBGE; Nename, para o casal montar lista junto) ([App Store](https://apps.apple.com/br/app/nomes-de-beb%C3%AAs-significado/id1156915968), [iFraldas](https://www.ifraldas.com.br/?p=59813)). O IBGE tem a ferramenta gratuita Nomes no Brasil. Significado e popularidade sozinhos **não se vendem**: já são de graça.
- **Pago e caro:** consulta humana (R$ 500 no Personare) e infoprodutos de numeróloga na Hotmart.
- **Espaço que sobra:** um relatório automático, barato, sobre **os nomes que o casal já está considerando, junto com o sobrenome deles**, com veredito comparativo e entregue em minutos. O valor que se vende é "ajudar a decidir" e "evitar arrependimento" (combinação ruim com o sobrenome, iniciais estranhas, nome que vai ter cinco na mesma sala), não a lista de significados.

## Vantagem que já temos
- Funil de relatório barato com prévia grátis, e-mail obrigatório, Pix via Asaas, oferta de saída, pixel Meta e painel por anúncio/idade/região, tudo em Cloudflare Workers + D1 (fonte: `agencia/negocios/astroia/0-briefing.md`). Dá para clonar o funil e trocar o produto.
- `lib/name-numerology.ts` já calcula alma, personalidade e expressão **só com as letras do nome** (tabela pitagórica). Ressalvas reais do código:
  - destino, maturidade, desafio e dias de força dependem da data de nascimento, que o bebê ainda não tem. Ou usamos só os números do nome, ou a data prevista do parto (que é dado de gestação, ver Riscos).
  - os textos falam com "você" adulto ("o seu nome vibra..."). Precisa reescrever para falar do bebê e comparar opções.
- **O que não temos e precisa ser construído:** base de significado e origem confiável (sugestão: curar à mão os ~500 nomes mais registrados, que cobrem boa parte dos pedidos, e marcar o resto como "significado não confirmado" em vez de deixar uma IA inventar), regras de sonoridade (sílabas, rima e repetição de som com o sobrenome, iniciais) e popularidade (IBGE).
- Talvez parte do público do AstroIA esteja nessa fase (quem faz o mapa de um filho, o produto "kid"). **[hipótese]** Não dá para reaproveitar a lista de e-mails numa marca separada sem base legal clara na LGPD; o reaproveitamento é de operação e código, não de público.

## Economia
Tudo abaixo é **estimativa**. A melhor referência que existe é o custo por venda real do AstroIA, que não está no briefing ([PREENCHER] lá).

- **Ticket:** entrada R$ 24,90 **[hipótese]**. Upsells possíveis: arte do nome em PDF para imprimir (R$ 9,90-14,90), sugestões de nomes novos que combinam com o sobrenome (R$ 9,90), oferta de saída nos moldes do AstroIA. Com 25-35% de aceite em um upsell de ~R$ 12, o **ticket médio provável fica em R$ 28-30** **[hipótese]**.
- **Custo de mídia no Meta:** não há dado oficial por nicho. Blogs de agência brasileiros dão CPM de R$ 15-40 para campanha de vendas com público frio em 2026 ([ViniEnsina](https://viniensina.com.br/cpm-medio-meta-ads-brasil-2026/), [Trafius](https://trafius.com.br/blog/cpm-medio-facebook-ads-brasil-2026)). Conta de exemplo **[hipótese]**: CPM R$ 25, CTR de 1,2% dá cerca de R$ 2,10 por clique; se 4% dos cliques compram, o custo por venda fica em ~R$ 52; se 8%, ~R$ 26.
- **Margem:** taxa do Pix no Asaas, Workers e e-mail somam poucos reais por venda **[hipótese, conferir a tarifa atual da conta]**. Então a conta fecha **só se o custo por venda ficar abaixo de ~R$ 22-25** com ticket médio de R$ 28-30. Com custo de R$ 40-50, cada venda dá prejuízo.
- **Recorrência:** quase nenhuma. É uma compra por gestação, numa janela de poucos meses. Dá para esticar com pós-compra: arte do nome, "mapa do bebê" quando nascer (aí ele tem data, e o AstroIA tem o produto kid), lembrancinha e convite. Mas isso é venda casada no tempo, não assinatura.
- **Indicação: é o ponto mais forte.** O nome é decidido em grupo (casal, avós, amigos). Um link grátis de "vote no nome" para mandar à família, com o comparativo resumido, faz cada comprador levar o produto para várias pessoas, e vários deles estão na mesma fase de vida. **[hipótese]** É isso que pode baixar o custo por venda abaixo do que o Meta sozinho entrega.

**Veredito econômico:** só se paga se o custo por venda for parecido com o melhor do AstroIA e a indicação funcionar. Sem as duas coisas, é um produto de margem fina e sem recompra.

## Riscos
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

## Teste mínimo (1 semana)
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

## Nota: 5/10 (potencial de lucro)
Público grande e renovado todo ano, dor real (o casal não decide), concorrentes pagos caros ou artesanais e funil que já sabemos operar. Mas o ticket é baixo, não há recompra, o que é grátis (significado, ranking) é abundante e existe risco real de a Meta limitar a otimização por ser um público "de gravidez". O lucro depende de duas hipóteses não provadas: custo por venda igual ao do AstroIA e o laço de indicação ("vote no nome") funcionar. Vale o teste de R$ 1.000 porque é barato e reaproveita quase tudo, mas a expectativa é de um negócio pequeno, não de algo que substitua o AstroIA.
