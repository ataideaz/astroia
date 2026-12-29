// Estoque de textos pagos sorteados por pessoa. REGRA do dono: no máximo 10% igual entre duas pessoas,
// e nenhuma frase repetida no mesmo resultado. Só no servidor. Sem gênero: serve para todo mundo.

/** Mês a mês: o tema que mexe com a pessoa naquele mês. [caixa][12] */
export const MONTH_THEME: string[][] = [
  [
    "Um gesto pequeno pesa mais que declaração. Repare em quem lembra do seu café.",
    "Você quer clareza. Pergunte uma vez, com calma, e acredite na resposta.",
    "O passado bate à porta. Atenda só se for para fechar direito.",
    "Dá para gostar sem se perder. Mantenha um programa que seja só seu.",
    "Alguém te vê de um jeito novo. Deixe a pessoa se aproximar no tempo dela.",
    "Carinho sem hora marcada resolve o que a conversa longa não resolveu.",
    "Se bater ciúme, conte o medo antes de contar a acusação.",
    "O romance pede cenário: vela, estrada ou um banco de praça.",
    "Você está mais exigente, e isso é bom. Critério não é frieza.",
    "Uma amizade pode mudar de cor. Vá devagar e com verdade.",
    "Quem te quer por perto dá um jeito. Observe agenda, não discurso.",
    "O coração pede descanso de drama. Escolha o amor que dorme bem.",
  ],
  [
    "Uma conta menor do que o esperado abre um respiro. Guarde a diferença.",
    "Seu preço pede revisão. Compare com o mercado, e não com a sua insegurança.",
    "Um acordo antigo pode ser melhorado com uma ligação de dez minutos.",
    "Desejo e necessidade se misturam na vitrine. Espere dois dias e veja o que sobra.",
    "Uma ideia de renda sai do papel se couber num sábado.",
    "Alguém pode pagar o que deve. Lembre a pessoa com educação e data.",
    "Bom período para trocar juros altos por um plano que caiba no mês.",
    "O barato vem com letra miúda. Leia até o fim.",
    "Você sente vontade de se dar um presente. Escolha um que dure.",
    "Dinheiro em conjunto pede planilha em conjunto.",
    "Uma economia chata começa a mostrar para que veio.",
    "Falar de valores sem baixar a voz é o treino do período.",
  ],
  [
    "Alguém acima de você observa como você lida com pressão. Respire antes de responder.",
    "Uma tarefa sem glamour vira porta de entrada para outra maior.",
    "O seu jeito de organizar começa a ser copiado. Tome isso como elogio e assine embaixo.",
    "Uma conversa de elevador vale mais que um relatório de vinte páginas.",
    "Dizer \"não sei, mas descubro\" aumenta a confiança em você.",
    "A vontade de mudar de área aparece. Pesquise antes de sonhar alto demais.",
    "Um conflito no time pede juiz, e você pode ser ponte.",
    "Seu descanso rende ideias que a mesa de trabalho não dá.",
    "Um reconhecimento chega com atraso. Receba do mesmo jeito.",
    "Aprender com alguém mais novo encurta meses.",
    "Você percebe qual tarefa te esgota. Ponha preço nela ou passe adiante.",
    "Uma apresentação bem ensaiada muda o seu lugar na fila.",
  ],
  [
    "O plano encolhe e, por isso mesmo, começa a andar.",
    "Um teste com cinco pessoas ensina mais que seis meses de planejamento.",
    "Falta um nome, uma data ou uma parceria. Escolha uma das três e resolva.",
    "O tédio do meio do caminho não é sinal para parar.",
    "Aparece uma ferramenta que faz em minutos o que te tomava a tarde.",
    "Alguém oferece ajuda. Aceite antes de explicar que não precisa.",
    "Trabalhe no que ninguém vê. Alicerce não ganha curtida.",
    "Um corte dói e melhora tudo.",
    "Volte à primeira anotação. O brilho do início ainda está lá.",
    "Mostre o meio do processo. Gente gosta de acompanhar obra.",
    "Uma versão emprestada de outra área encaixa como luva.",
    "Defina o que é \"pronto\", para não polir até sumir.",
  ],
  [
    "Uma visita curta vale mais que um domingo inteiro de obrigação.",
    "Alguém muda de papel: quem cuidava passa a precisar de cuidado.",
    "A mesa da cozinha resolve o que o corredor complicou.",
    "Um segredo de família perde o peso quando vira história contada com respeito.",
    "O barulho da casa pede regra simples, colada na porta.",
    "Bicho, criança ou planta te ensina paciência esta semana.",
    "Você imita um gesto dos seus pais e acha graça.",
    "Uma herança que não é dinheiro aparece: receita, sotaque, coragem.",
    "Dizer \"hoje eu não posso ir\" também mantém o laço saudável.",
    "Um quarto muda de função, e a rotina respira.",
    "Quem chegou à família por escolha merece lugar na foto.",
    "Comemore um aniversário esquecido, mesmo fora da data.",
  ],
  [
    "Uma gaveta esvaziada mexe em você mais do que devia. Continue.",
    "O fim que você temia vem mais manso do que o ensaio.",
    "Troque a pergunta \"por que comigo?\" por \"e agora?\".",
    "Alguém reage mal à sua mudança. Não é prova de que você errou.",
    "Você deixa de contar a velha história, e ela encolhe.",
    "Um adeus dito cedo evita três despedidas tortas.",
    "Queira menos explicação e mais distância.",
    "O espaço vago assusta por uns dias. Não o preencha com pressa.",
    "Aquilo que você jurava precisar passa uma semana sem fazer falta.",
    "Cicatriz coça quando está fechando.",
    "Dê um destino bonito ao que não serve mais: doe, plante, transforme.",
    "Você muda de opinião sobre algo que defendia com unhas e dentes.",
  ],
  [
    "Uma noite boa conserta metade do humor da semana.",
    "O corpo pede chão: ande, alongue, encoste na grama.",
    "Troque o \"depois eu descanso\" por quinze minutos agora.",
    "Um prato simples, feito por você, vale como carinho.",
    "O pescoço conta quanto você carregou. Escute antes que ele grite.",
    "Ria com alguém que não exige performance.",
    "Menos tela na cama, mais sonho na memória.",
    "Um exame em dia tira um peso silencioso das costas.",
    "Mexa-se por prazer, e não por castigo.",
    "Uma manhã sem despertador vira remédio.",
    "Diga em voz alta que está difícil. Metade da carga sai na frase.",
    "Água, sombra e pausa: o trio que você esquece quando corre.",
  ],
  [
    "Um bate e volta te devolve uma semana de paciência.",
    "Um sotaque diferente te faz rir e pensar.",
    "Guarde o comprovante, a foto do documento e a calma.",
    "Você descobre que conhece pouco o próprio estado.",
    "Uma estrada antiga ganha outro sentido com a companhia certa.",
    "O mapa na parede vira conversa, e a conversa vira data.",
    "Viaje pela cozinha: um tempero de longe já muda a noite.",
    "Um atraso rende um encontro que o horário certo não daria.",
    "Vá onde o sinal do celular é fraco.",
    "Alguém te convida para dormir em rede. Vá.",
    "Volte a um lugar da infância com olhos de adulto.",
    "A mala pequena te ensina o que é essencial.",
  ],
  [
    "Uma dúvida boba, feita em voz alta, salva a turma inteira.",
    "Troque o resumo dos outros pelo seu, mesmo que saia torto.",
    "Um documentário puxa um livro, que puxa um assunto novo.",
    "A memória gosta de sono, e não de café às duas da manhã.",
    "Você entende hoje o que ouviu há anos numa sala de aula.",
    "Estudar com música sem letra pode ser o ajuste que faltava.",
    "Marque a prova antes de ter certeza de tudo.",
    "Um caderno bonito ajuda, mas é a página usada que conta.",
    "Explique o tema a uma criança e veja onde você enrola.",
    "Dez minutos de revisão valem mais que uma hora de culpa.",
    "Um idioma volta à cabeça por causa de uma canção.",
    "Peça para alguém te fazer perguntas difíceis de propósito.",
  ],
  [
    "O riso de um desconhecido muda o rumo da tarde.",
    "Você chega na hora em que alguém estava desistindo da vaga.",
    "Um elogio seu, dito sem interesse, abre uma porta para você.",
    "Aquela roupa esquecida serve e ainda rende assunto.",
    "Algo dá errado no melhor momento possível.",
    "Você responde rápido e, por isso, fica com o melhor lugar.",
    "Um apelido antigo reaparece numa boca querida.",
    "Seu palpite sobre um filme, um caminho ou uma pessoa acerta em cheio.",
    "Um encontro marcado por engano vira amizade.",
    "Vão te oferecer algo que você nem tinha contado que queria.",
    "O sol aparece bem no dia do seu programa.",
    "Quem ouve a sua ideia conhece justamente quem você precisa.",
  ],
];

/** As 14 palavras em outras vozes: [quem é, a força, o outro lado], duas opções de cada. */
export const WORD_DEEP: string[][][] = [
  [["O frio na barriga te visita, e você abre a porta mesmo assim.", "Você prefere um arranhão a uma vida inteira na calçada."], ["Diante do problema, a sua mão levanta primeiro.", "Você empresta bravura a quem está por perto."], ["Nem todo salto precisa ser hoje. Medir a altura também é valentia.", "Às vezes você enfrenta o mundo para não enfrentar uma conversa."]],
  [["Convencer você dá trabalho. Desconvencer, então, é obra.", "Você segura a corda quando todos já soltaram."], ["O que você assume chega ao fim, com chuva ou sem.", "A sua constância vale mais que talento de um dia."], ["Pode sobrar convicção onde faltava escuta.", "Tem batalha que só continua porque ninguém avisou que acabou."]],
  [["Você nota a curtida, o tom de voz e o perfume diferente.", "O que é seu, você protege até com o olhar."], ["Seu cuidado com o vínculo é sincero e atento.", "Você valoriza o que tem antes de correr o risco de perder."], ["Vigiar cansa os dois lados, e não segura ninguém.", "A comparação te rouba o que já é seu."]],
  [["Você acha graça onde o resto vê fila, chuva e boleto.", "Seu talento é transformar tropeço em história boa."], ["Uma frase sua muda a temperatura da sala.", "Rindo, você diz verdades que ninguém aceitaria sérias."], ["Quem ri de tudo às vezes esconde o que não tem graça.", "Alguém pode achar que você está bem só porque está brincando."]],
  [["No meio do incêndio, você pergunta onde fica o extintor.", "O seu silêncio descansa quem senta ao lado."], ["Você pensa com clareza quando a pressão sobe.", "Decisão difícil fica menor depois de passar por você."], ["Guardar tudo em paz aparente também adoece.", "Sua falta de pressa pode parecer falta de vontade."]],
  [["Você lê o clima da sala antes de tirar o casaco.", "Um aperto no peito te avisa, e raramente à toa."], ["Você capta o que a pessoa quis dizer, e não só o que disse.", "Seu primeiro palpite economiza semanas."], ["O medo sabe imitar pressentimento. Confira a voz.", "Adivinhar os outros pode te poupar de perguntar, e aí mora o engano."]],
  [["Chegar é bom, mas você já está de olho na próxima escada.", "Pouco nunca te serviu de medida."], ["Você faz do sonho uma lista e da lista um calendário.", "Sua fome de crescer puxa quem anda junto."], ["O pódio fica vazio quando não há com quem dividir.", "Descansar te dá culpa, e a culpa te rouba o fôlego."]],
  [["Você ama com sopa, casaco e recado na geladeira.", "Seu abraço chega antes da pergunta."], ["Gente difícil amolece perto de você.", "Você cria casa onde só havia endereço."], ["Você se oferece tanto que esquece de se receber.", "Esperar que adivinhem o seu cansaço é uma forma de solidão."]],
  [["Porta fechada te dá coceira nos pés.", "Você obedece ao vento e a mais quase ninguém."], ["Você encontra saída onde só havia regra.", "Seu exemplo autoriza os outros a serem quem são."], ["Fugir e voar se parecem vistos de longe.", "Sem nenhum laço, até o céu fica pequeno."]],
  [["Sua cabeça abre vinte abas, e uma delas está tocando música.", "Você chega ao futuro antes dele e já sofre lá."], ["Você prevê o buraco e avisa o grupo inteiro.", "Sua mente ligeira liga pontos que ninguém viu."], ["O pior cenário é só um roteiro, e ficção é o seu forte.", "Tentar controlar o amanhã custa o sabor de hoje."]],
  [["Entre o bonito e o verdadeiro, você escolhe o segundo.", "O seu rosto entrega o que a boca tenta segurar."], ["Quem recebe um elogio seu sabe que é real.", "Você limpa o ar com uma conversa de cinco minutos."], ["Franqueza sem carinho vira pedra no sapato alheio.", "Nem toda opinião precisa sair do rascunho."]],
  [["Na sua vida, segunda-feira tem trilha sonora.", "Uma vírgula fora do lugar já te acende o alerta."], ["Você emociona, diverte e convence na mesma frase.", "Sua intensidade acorda quem vivia no automático."], ["Todo mundo fica exausto quando cada garoa vira temporal.", "Às vezes você briga com a cena que imaginou."]],
  [["Você engole o choro, mas não o seu valor.", "Pedir é a palavra mais pesada do seu dicionário."], ["Você se levanta com a cabeça alta depois da queda.", "Seu respeito por si ensina os outros a te respeitar."], ["Ganhar o silêncio e perder a companhia é troca ruim.", "Aquilo que você chama de dignidade pode ser só medo de um não."]],
  [["Você tem um museu particular, com entrada franca para a memória.", "Uma esquina, um cheiro, e lá está você em outro ano."], ["Você mantém vivas pessoas que o tempo levaria.", "Sua gratidão tem nome, data e endereço."], ["O antigamente também tinha dias ruins. Você só não os emoldurou.", "Olhar demais para trás faz tropeçar no presente."]],
];

/** Planetas do nascimento por signo: Lua, Vênus (duas opções), Marte e Júpiter. */
export const MOON_IN: string[] = [
  "sente rápido, explode e esquece antes dos outros", "acalma com comida, silêncio e cheiro de casa", "precisa falar para entender o que sente", "guarda cada carinho e cada arranhão",
  "quer o olhar de quem ama, mesmo quando diz que não", "arruma a gaveta quando o peito está bagunçado", "sofre com clima ruim e tenta agradar os dois lados", "vai ao fundo e volta com a resposta",
  "transforma tristeza em estrada", "segura o choro até a porta fechar", "precisa entender a emoção antes de vivê-la", "chora com propaganda e adivinha a dor alheia",
];
export const VENUS_IN: string[][] = [
  ["se interessa na hora e gosta de conquista", "prefere faísca a promessa"], ["ama com as mãos, com a mesa posta e com o tempo", "quer calma, pele e lealdade"], ["se encanta pela risada e pela resposta rápida", "namora primeiro com as palavras"], ["oferece abrigo e quer raízes", "se liga a quem lembra das datas"],
  ["ama com plateia, presente e aplauso", "derrete com admiração sincera"], ["mostra afeto em favor feito sem alarde", "escolhe devagar e nota cada cuidado"], ["quer beleza, delicadeza e decisão a dois", "foge de grosseria e adora gentileza"], ["entra de cabeça ou nem entra", "procura verdade até onde dói"],
  ["quer companhia para aventura e gargalhada", "ama melhor com a janela aberta"], ["leva a sério, testa o tempo e fica", "demonstra com presença nas horas difíceis"], ["gosta de quem não se parece com ninguém", "faz da amizade a porta do amor"], ["idealiza, perdoa e se entrega", "ama como quem escuta uma canção"],
];
export const MARS_IN: string[] = [
  "vai primeiro e pergunta depois", "demora a arrancar, mas ninguém freia", "vence no argumento e se cansa na repetição", "ataca de lado e defende os seus com garra",
  "faz com gosto quando alguém está olhando", "executa com precisão e se irrita com desleixo", "pesa os dois lados até o último minuto", "calcula em silêncio e acerta o alvo",
  "atira longe e corrige no caminho", "sobe um degrau por dia, sem alarde", "faz do próprio jeito e surpreende", "segue a maré e chega aonde não se esperava",
];
export const JUPITER_IN: string[] = [
  "se arrisca primeiro e aprende andando", "cultiva com paciência e colhe por muitos anos", "conhece gente, lê, pergunta e junta ideias", "tem um ninho seguro para onde voltar",
  "acredita no próprio brilho e o divide", "melhora um detalhe por vez", "encontra bons parceiros", "encara o que os outros evitam",
  "aponta para longe e tem fé no caminho", "assume responsabilidade e cumpre", "abre espaço para o novo e para a turma", "confia, imagina e ajuda sem cobrar",
];

/** Casal por distância (0 a 6), outra opção: [o que une, onde pega, combinado, química, dia a dia, futuro, as Luas, Marte e Vênus]. */
export const PAIR_ALT: string[][] = [
  ["Um começa a frase e o outro termina. Há descanso em ser compreendido assim.", "Quando os dois teimam na mesma coisa, falta quem abra a janela.", "Revezem: num mês um puxa, no outro é a vez de quem ficou.", "O fogo de vocês é de lareira. Joguem uma lenha diferente de vez em quando.", "Vocês têm as mesmas manias. Contratem ajuda ou façam rodízio justamente na tarefa odiada.", "O mesmo sonho dobrado anda ligeiro. Só confiram se ele ainda serve aos dois.", "A tristeza de um acende a do outro. Decidam quem fica de pé em cada tempestade.", "O desejo fala o mesmo idioma, sem precisar de tradução."],
  ["Vocês moram em ruas paralelas: perto o bastante para acenar, longe o bastante para surpreender.", "Aquilo que um acha óbvio, o outro nem tinha notado.", "Uma vez por mês, cada um ensina ao outro um hábito seu.", "Há um charme em não entender tudo. Perguntem com malícia e com carinho.", "Quem madruga e quem vira a noite podem dividir a casa por turnos.", "Um passo de cada, alternado, e o caminho de vocês sai bonito.", "O colo que um pede é diferente do colo que o outro sabe dar. Dá para aprender.", "Um acende devagar, o outro já chega aceso. Preliminar aqui é conversa."],
  ["Antes de tudo, vocês gostam da companhia um do outro. Isso segura muita chuva.", "O risco é virar dupla de trabalho e esquecer o beijo.", "Proíbam assunto prático depois das nove da noite.", "Flerte por mensagem funciona melhor do que grande cenário.", "A casa anda leve quando a lista é dividida com música alta.", "Metas de um ano rendem muito nas mãos de vocês.", "Vocês se animam com pouca coisa: um lanche, uma piada, uma volta.", "Brincar é a senha. Quando fica sério demais, a vontade some."],
  ["Um desafia o outro a ser maior, e isso vicia.", "Ninguém gosta de ceder primeiro, e a louça paga o preço.", "Criem uma palavra de pausa. Quem disser, os dois param por meia hora.", "A tensão é parte do encanto, desde que ninguém saia machucado.", "Cada um manda num território: finanças, cozinha, viagens. Sem palpite.", "Se o plano couber a ambição dos dois, sai coisa grande daí.", "Quando um precisa de barulho, o outro quer porta fechada. Avisem antes de sumir.", "A provocação esquenta. O deboche esfria. A diferença é o respeito."],
  ["Estar junto não exige esforço, como sentar na cadeira de sempre.", "Por medo de estragar o que é bom, vocês calam o incômodo.", "Marquem uma conversa por mês só para o que ficou engasgado.", "O toque é fluente. Inventem lugares e horários novos para ele.", "Vocês quase nunca discutem por rotina, então cuidem para não cair no sono.", "Há terreno firme para um risco: mudança, filho, negócio ou estrada.", "Um olhar já basta para saber que o dia foi pesado.", "A vontade combina no ritmo e no jeito. Surpresa é o tempero que falta."],
  ["Vocês nunca terminam de se conhecer, e aí está a graça.", "Cada um jura que avisou, e ninguém ouviu.", "Repitam o combinado em voz alta e anotem num lugar comum.", "O que intriga aproxima. Deixem um pouco de mistério de propósito.", "Dois calendários, dois jeitos de guardar o arroz e uma dose extra de paciência.", "O futuro pede revisões frequentes, como mapa de cidade em obra.", "Ofereçam ajuda perguntando \"colo ou solução?\".", "Um dá sinais que o outro não lê. Falem o que querem, sem vergonha."],
  ["Vocês se olham como quem encontra a metade do mapa que faltava.", "A mesma diferença que encantou no início vira queixa num dia ruim.", "Defendam por cinco minutos a opinião do outro, como se fosse sua.", "A atração cresce na distância e explode no reencontro.", "Um freia, um acelera. Combinem quem dirige em cada assunto.", "Projetos bons para vocês têm raiz e asa ao mesmo tempo.", "O que falta em um sobra no outro, inclusive o choro e o silêncio.", "Ninguém fica neutro perto do outro. Usem isso a favor."],
];

/** Momento do casal: mais jeitos de dizer. */
export const PHASE_ALT: string[][] = [
  ["Não corra para dar nome. Em 2027, observe como {n} trata garçom, atraso e notícia ruim.", "Contem histórias da infância. Em poucas noites, dá para saber muito sobre {n}."],
  ["O começo já passou, e o melhor pode estar vindo. Conheçam em 2027 um lado do outro que ainda não teve chance de aparecer.", "Façam planos que caibam no bolso e na vontade dos dois. {N} vai gostar de participar das perguntas."],
  ["O amor de vocês mora entre a pia e a cama. Em 2027, reservem uma noite fixa em que ninguém fala de casa.", "Vocês já provaram que aguentam o tranco. Agora falta voltar a se paquerar no corredor."],
  ["Antes de mais um recomeço, escrevam o que precisa ser diferente. Sem isso, muda a data e não a história.", "Entre idas e vindas, pergunte se {n} te traz paz ou só saudade. As duas respostas ajudam."],
];

/** As 14 palavras na outra pessoa, outra opção: [o que traz, quando aperta]. */
export const SEEN_ALT: string[][] = [
  ["{N} te convida a pular do muro, e você descobre que gosta.", "Nem todo dia é dia de salto. Diga quando você quer ficar no chão."],
  ["Se {n} prometeu, pode riscar da lista: vai acontecer.", "Ofereça duas escolhas em vez de uma ordem."],
  ["Você nunca duvida de que faz diferença na vida de {n}.", "Mostrem confiança com atitude, e não com senha de celular."],
  ["Com {n}, até fila de banco vira programa.", "Se a graça machucar, avise na hora, sem rir junto."],
  ["Perto de {n}, o seu coração desacelera.", "Peça uma reação: às vezes você precisa de vento, e não de brisa."],
  ["{N} compra o seu doce preferido no dia exato em que você precisava.", "Diga com palavras o que sente, para ninguém viver de palpite."],
  ["{N} te lembra de que dá para querer mais da vida.", "Comemorem as conquistas antes de abrir a próxima planilha."],
  ["Você nunca sai de perto de {n} com fome ou com frio.", "Devolva o cuidado de surpresa, sem esperar data."],
  ["{N} escolhe ficar todos os dias, e isso vale mais que obrigação.", "Peça companhia em vez de cobrar presença."],
  ["{N} pensa no guarda-chuva, na bateria e na sua mãe.", "Nas noites de preocupação, segure a mão antes de dar conselho."],
  ["{N} não te deixa sair de casa com alface no dente nem com ideia ruim.", "Combinem que crítica vem com um abraço de brinde."],
  ["{N} faz de um jantar comum uma noite para lembrar.", "Pergunte: \"quer que eu escute ou que eu resolva?\"."],
  ["{N} anda de cabeça erguida e te ajuda a erguer a sua.", "Dê espaço para {n} voltar sem plateia e sem sermão."],
  ["{N} guarda o ingresso, a data e a roupa daquele dia.", "Façam hoje uma foto que valha a pena guardar."],
];

/** Raio-x: uma dica própria por área: Conversa, Química, Carinho, Rotina, Planos. */
export const XRAY_TIPS: string[][] = [
  ["Troquem o \"nada não\" por \"ainda não sei explicar\".", "Assunto delicado rende mais caminhando lado a lado.", "Uma pergunta por vez, e silêncio até a resposta chegar.", "Mandar áudio no calor do momento quase sempre dá retrabalho.", "Repitam com as suas palavras o que o outro disse.", "Deixem o celular virado para baixo durante o jantar.", "Falem do problema como se ele estivesse do outro lado da mesa.", "Quem interrompe paga o sorvete.", "Contem também as coisas bobas: intimidade mora nelas.", "Se o tom subir, troquem de cômodo e de copo d'água."],
  ["Um beijo de despedida mais comprido muda o dia.", "Mandem um recado atrevido antes do almoço.", "Durmam uma noite do lado trocado da cama.", "Dancem uma música lenta na cozinha.", "Arrumem-se um para o outro numa quarta-feira.", "Digam o que gostam, com nome e detalhe.", "Um banho juntos conta como encontro.", "Deixem a saudade trabalhar: um dia longe também aquece.", "Toque sem segunda intenção cria a primeira.", "Mudem a luz, o lugar ou a hora."],
  ["Peçam o abraço em vez de esperar que ele venha.", "Aprendam o jeito preferido do outro de receber afeto.", "Um cafuné de cinco minutos vale por um discurso.", "Agradeçam o que virou costume.", "Elogiem na frente dos amigos.", "Guardem um doce para dividir no fim do dia.", "Perguntem como foi a noite, e não só como foi o trabalho.", "Façam as pazes com gesto quando faltar palavra.", "Levem um copo d'água sem que ninguém peça.", "Escolham um apelido que só exista entre vocês."],
  ["Domingo à noite, dez minutos para combinar a semana.", "Quem cozinha não lava, e sem negociação.", "Um calendário visível evita meia dúzia de discussões.", "Respeitem o mau humor matinal de quem o tem.", "Troquem uma obrigação por mês, só para lembrar do trabalho que dá.", "Façam juntos a parte mais chata, com música.", "Deixem um dia sem plano nenhum.", "Reclamem da tarefa, e não da pessoa.", "Um cesto para a bagunça de cada um salva a paz.", "Celebrem a conta paga com pipoca."],
  ["Cada um escreve um desejo num papel. Abram no mês seguinte.", "Escolham um lugar para conhecer antes do fim do ano.", "Poupem juntos um valor pequeno, com nome e apelido.", "Perguntem: \"onde você nos vê daqui a três anos?\".", "Risquem um plano antigo que já não diz nada.", "Convidem um casal que vocês admiram para jantar.", "Decidam o próximo feriado hoje.", "Separem o sonho de um, o sonho do outro e o sonho dos dois.", "Um projeto manual, como pintar uma parede, ensina muito sobre vocês.", "Ponham no calendário a data de rever o combinado."],
];

/** O que agrada a outra pessoa, por casa solar: mais 7 opções. */
export const PLEASE_ALT: string[][] = [
  ["uma manhã inteira do jeito preferido", "ser a primeira pessoa a saber da novidade", "um convite escrito à mão", "torcida para uma ideia nova", "uma foto bonita, tirada sem avisar", "um presente escolhido a dedo", "escolher o restaurante e a música"],
  ["um cobertor novo e um filme velho", "saber que a conta está paga", "um perfume, um pão quente, uma flor", "massagem nas costas sem relógio", "um cofrinho com destino combinado", "o doce que só existe naquele bairro", "tempo para decidir sem pressão"],
  ["uma piada interna no meio de um dia feio", "um livro com dedicatória", "falar sobre tudo e sobre nada", "uma história interrompida só por beijo", "um jogo de perguntas curiosas", "responder rápido, só dessa vez", "um caminho diferente na volta para casa"],
  ["cheiro de bolo no forno", "ouvir uma história de quando você era criança", "que alguém tranque a porta e diga \"chega por hoje\"", "um porta-retrato novo", "chegar e encontrar a luz acesa", "um pijama confortável e nenhum compromisso", "carinho com a família que veio junto"],
  ["ingressos para qualquer coisa", "um elogio dito em público", "bancar a criança por uma tarde", "uma dança improvisada na sala", "que riam das suas piadas ruins", "uma surpresa na hora do almoço", "tirar fotos fazendo careta"],
  ["encontrar a cama feita", "um remédio, um chá e um \"deixa que eu vejo isso\"", "que lembrem da consulta marcada", "uma lista dividida ao meio", "marmita pronta com bilhete", "um dia em que nada quebra", "um \"obrigado\" por algo pequeno"],
  ["uma mesa bonita para dois", "resolver uma mágoa com voz baixa", "ganhar uma discussão sem disputa", "que perguntem a sua opinião sobre a roupa", "mãos dadas no mercado", "um acordo cumprido sem lembrete", "flores ou música, sem motivo"],
  ["que fiquem perto sem fazer perguntas", "uma verdade dita com cuidado", "um banho demorado a dois", "conversar no escuro", "que respeitem uma porta fechada", "ouvir \"eu não vou contar a ninguém\"", "um abraço que não solta primeiro"],
  ["um mapa aberto em cima da mesa", "comida de um país que não conhece", "uma conversa sobre fé, estrelas ou destino", "sair sem saber a hora de voltar", "um curso feito em dupla", "ouvir \"por que não?\"", "ver o horizonte de algum lugar alto"],
  ["que celebrem a pequena vitória da semana", "jantar pronto depois da reunião", "alguém que defenda o seu descanso", "um cartão dizendo que o esforço vale", "ajuda para ensaiar uma conversa difícil", "desligar o telefone do trabalho às oito", "ser mais que o próprio cargo por uma noite"],
  ["uma mesa cheia de amigos", "um presente esquisito e perfeito", "que aceitem um plano sem pé nem cabeça", "dividir uma causa ou uma torcida", "tempo longe, seguido de saudade boa", "um jogo em equipe", "conhecer gente nova ao seu lado"],
  ["dormir até o corpo cansar de dormir", "um filme que faça chorar, com lenço ao lado", "que baixem o volume do mundo", "um passeio perto da água", "ouvir \"não precisa explicar\"", "uma tarde de chuva sem agenda", "ganhar um sonho contado no ouvido"],
];

/** Ideias a dois: os 12 meses do casal e o sorteio de encontros saem daqui, sem repetir. */
export const COUPLE_IDEAS: string[] = [
  "Aprendam juntos três passos de forró.", "Façam uma noite de perguntas, com um copo para cada resposta sincera.", "Invertam quem cozinha por uma semana.", "Escolham uma planta e deem um nome a ela.", "Vejam o nascer do sol, nem que seja da janela.",
  "Montem um quebra-cabeça até a última peça.", "Visitem um bairro em que vocês nunca entraram.", "Cada um escolhe a roupa do outro para sair.", "Comam sobremesa antes do jantar.", "Gravem um áudio para ouvir só no fim de 2028.",
  "Vão a uma livraria e leiam a primeira página de cinco livros.", "Durmam na sala, com colchão no chão.", "Inventem um feriado e comemorem todo ano.", "Façam um passeio de bicicleta sem destino.", "Peçam ao garçom que escolha o prato.",
  "Contem as três coisas mais bobas que já fizeram por amor.", "Tirem uma foto por dia durante uma semana.", "Aprendam uma receita da família de cada um.", "Joguem cartas valendo tarefas da casa.", "Olhem as estrelas e inventem constelações.",
  "Passem um dia sem reclamar de nada. Quem falhar faz o café.", "Escrevam a história de como se conheceram, em duas versões.", "Vão a um brechó com um valor máximo combinado.", "Façam um piquenique dentro de casa.", "Escutem o disco preferido um do outro, do começo ao fim.",
  "Marquem um ensaio de fotos com o celular apoiado num livro.", "Plantem temperos na janela.", "Visitem uma feira de artesanato e tragam uma coisa inútil.", "Façam uma lista de filmes ruins e assistam ao pior.", "Tomem um sorvete de sabor que nenhum dos dois pediria.",
  "Resolvam juntos uma palavra cruzada.", "Convidem os pais, os amigos ou os vizinhos para um café.", "Finjam que acabaram de se conhecer e se apresentem de novo.", "Subam uma ladeira e comemorem no topo.", "Montem uma caixa de lembranças do ano.",
  "Aprendam a dizer \"eu te amo\" em cinco línguas.", "Passem um domingo inteiro sem relógio.", "Cada um planeja metade da noite, em segredo.", "Façam pão e comam ainda quente.", "Visitem um aquário, um zoológico ou um parque.",
  "Troquem mensagens como se fosse o começo.", "Assistam a um jogo e torçam por times trocados.", "Pintem um quadro a quatro mãos, sem talento mesmo.", "Escolham um presente de até dez reais.", "Vão ao cinema na primeira sessão do dia.",
  "Criem um drinque, com ou sem álcool, com o nome de vocês.", "Leiam um conto em voz alta antes de dormir.", "Façam uma trilha curta e levem fruta.", "Passem a tarde numa rede.", "Arrumem um armário e contem a história de cada objeto.",
  "Cantem no carro até perder a voz.", "Façam uma aula experimental de qualquer coisa.", "Escrevam um elogio no espelho embaçado.", "Troquem uma noite de série por um jogo de tabuleiro.", "Vão a uma cidade próxima só para almoçar.",
  "Imitem um ao outro por cinco minutos, com carinho.", "Preparem uma cesta de café da manhã.", "Comprem o jornal e leiam o horóscopo rindo.", "Visitem o lugar onde um de vocês cresceu.", "Reencontrem um casal de amigos que sumiu.",
  "Façam um desfile com as roupas mais antigas.", "Escolham juntos uma causa para ajudar.", "Tomem café numa padaria às seis da manhã.", "Apaguem as luzes e contem histórias de terror.", "Montem uma cabana com lençóis.",
  "Combinem um dia de silêncio leve, só com bilhetes.", "Revejam o primeiro filme que viram juntos, ou escolham um para ser o primeiro.", "Façam uma horta, um aquário ou um móvel.", "Comam com as mãos, numa toalha no chão.", "Deem um passeio noturno para ver as casas iluminadas.",
  "Aprendam um truque de mágica.", "Façam uma disputa de aviãozinho de papel.", "Joguem conversa fora num banco de praça.", "Troquem três músicas que contam quem vocês são.", "Escrevam um cardápio com os pratos da relação.",
  "Façam um dia de turista na própria cidade.", "Aluguem um barquinho, um pedalinho ou um caiaque.", "Comemorem uma data que ninguém comemora.", "Vão a uma apresentação de escola, coral ou teatro amador.", "Preparem uma mesa bonita para comer pizza.",
  "Façam a árvore genealógica dos dois lados.", "Escolham uma série e jurem não assistir sem o outro.", "Tomem um banho de cachoeira ou de mangueira.", "Passeiem com um cachorro, próprio ou emprestado.", "Troquem o elevador pela escada e parem para um beijo em cada andar.",
  "Façam um bolo de aniversário fora de época.", "Escrevam os defeitos fofos um do outro.", "Vão a um karaokê e escolham a música do outro.", "Montem o roteiro da viagem impossível.", "Liguem para alguém que torce por vocês.",
  "Consertem alguma coisa juntos, com calma.", "Façam uma noite temática de um país.", "Pulem ondas, poças ou corda.", "Peçam desculpa por algo antigo e pequeno.", "Caminhem na chuva fina.",
  "Tirem um cochilo no meio da tarde.", "Troquem cartas que só podem ser abertas no aniversário.", "Assistam ao vídeo de um casamento da família.", "Passem a noite sem luz elétrica, só com velas em lugar seguro.", "Provem três queijos, três cafés ou três chocolates.",
  "Façam a mala um do outro para um fim de semana.", "Deixem um recado para quem morar na casa daqui a cem anos.", "Escolham o próximo livro da casa e dividam os capítulos.", "Vão de ônibus até o ponto final só para ver.", "Terminem o dia dizendo o que foi bom.",
  "Aprendam a fazer um nó de marinheiro.", "Escolham uma padaria nova e avaliem o pão de queijo.", "Façam uma lista de apelidos proibidos.", "Joguem dominó com os mais velhos.", "Vejam fotos de quando cada um tinha dez anos.",
  "Façam compras com a lista escrita pelo outro.", "Assistam a um filme mudo e dublem as vozes.", "Comam pastel na feira de sábado.", "Escrevam uma placa engraçada para a porta de casa.", "Passem um café e leiam a borra, só de brincadeira.",
  "Soltem pipa ou empinem uma sacola.", "Vão a um sebo atrás de um livro com dedicatória.", "Troquem de lado no sofá por uma semana.", "Preparem uma cápsula do tempo com cinco objetos.", "Façam uma guerra de travesseiros.",
  "Tomem um caldo quente numa noite fria.", "Escolham um quadro torto e deixem torto de propósito.", "Visitem um mercado municipal com fome.", "Aprendam o nome de três árvores da rua.", "Façam uma corrida até o portão, valendo sobremesa.",
  "Ouçam rádio e adivinhem a próxima música.", "Montem um álbum só com fotos tremidas.", "Cumprimentem os vizinhos com um bolo.", "Usem a roupa de festa para lavar a louça.", "Criem um aperto de mão secreto.",
  "Pesquisem o significado dos nomes de vocês.", "Tomem sol na varanda com uma fruta gelada.", "Vejam uma peça de teatro de bairro.", "Façam um brinde a alguém que já se foi.", "Contem estrelas, carros vermelhos ou janelas acesas.",
  "Troquem o toque do celular um do outro.", "Vão dormir cedo, só porque sim.", "Desenhem a casa dos sonhos num guardanapo.", "Façam um lanche no lugar onde deram o primeiro beijo, ou perto dele.", "Cuidem de uma criança por uma tarde e troquem olhares.",
  "Descubram um rio, um córrego ou uma nascente por perto.", "Façam uma receita sem medir nada.", "Peçam uma história de amor aos avós de alguém.", "Marquem um almoço no meio da semana.", "Troquem uma camiseta e usem por um dia.",
];

/** Desafio de 7 dias: mais 7 opções por dia. */
export const WEEK_ALT: string[][] = [
  ["Dizer bom dia antes de olhar o telefone", "Escrever uma palavra carinhosa num papel e pôr no bolso do outro", "Mandar uma música com um recado de uma linha", "Elogiar uma coisa que você nunca elogiou", "Ligar em vez de escrever", "Agradecer por algo do ano passado", "Dar um abraço de vinte segundos"],
  ["Perguntar sobre um amigo ou um trabalho e lembrar do nome", "Ouvir a música preferida do outro com atenção", "Pedir que o outro conte um sonho recente", "Perguntar o que deixou o outro feliz na infância", "Trocar uma lembrança engraçada da escola", "Perguntar \"do que você precisa hoje?\"", "Escutar uma queixa e responder só \"eu entendo\""],
  ["Lavar a louça antes que alguém lembre", "Preparar um lanche surpresa", "Cuidar da roupa, do lixo ou do cachorro por um dia", "Fazer a ligação chata no lugar do outro", "Arrumar a cama com capricho de hotel", "Buscar ou levar o outro a algum lugar", "Deixar a casa cheirosa para quem chega"],
  ["Ver o pôr do sol sem tirar foto", "Cozinhar com o rádio ligado", "Jogar uma partida de qualquer coisa", "Tomar um chá na varanda ou na calçada", "Ler lado a lado por vinte minutos", "Desenhar um ao outro e rir do resultado", "Dar uma volta no quarteirão em silêncio"],
  ["Mostrar uma foto que você guarda e dizer por quê", "Contar quando sentiu orgulho do outro", "Repetir uma frase bonita que ouviu do outro", "Revelar o que chamou a sua atenção na primeira vez", "Contar um medo que diminuiu com essa relação", "Escolher a cena favorita de vocês até hoje", "Dizer uma mania do outro de que você sentiria falta"],
  ["Pedir um carinho específico", "Dizer do que você gostaria mais no mês que vem", "Contar algo que te incomodou, sem acusar", "Admitir um erro que você vinha disfarçando", "Pedir ajuda numa coisa que você sempre faz por conta própria", "Combinar um limite que faça bem aos dois", "Dizer um sim que você estava adiando"],
  ["Pôr um passeio no calendário e proteger a data", "Fazer uma lista de cinco vontades para o ano", "Escolher uma tradição nova para vocês", "Combinar o próximo desafio", "Abrir uma poupança com nome engraçado", "Planejar um jantar com quem vocês amam", "Escrever onde querem estar no próximo réveillon"],
];

/** Títulos dos cartões que viram: 10 para as caixas, 12 para os meses. */
export const FLIP: string[][] = [
  ["Faça", "Evite"], ["Aposte nisso", "Fuja disso"], ["Vai fundo", "Pisa leve"], ["Diga sim", "Diga não"], ["Abra a porta", "Feche a porta"], ["Solta", "Segura"], ["Alimente", "Corte"], ["Leve na mala", "Deixe em casa"], ["Funciona", "Atrapalha"], ["Chama a sorte", "Espanta a sorte"],
  ["Comece por aqui", "Pare por aqui"], ["Luz verde", "Luz vermelha"], ["Vale a pena", "Não compensa"], ["Mais disso", "Menos disso"], ["Pode ir", "Melhor não"], ["Regue", "Deixe secar"], ["Ganha pontos", "Perde pontos"], ["Plante", "Arranque"], ["A Luna aprova", "A Luna desaprova"], ["Vento a favor", "Vento contra"], ["Capriche", "Dispense"], ["Boa ideia", "Cilada"],
];

/** Mais 12 frases por tema para os meses. */
export const MONTH_THEME_2: string[][] = [
  ["Um olhar demorado diz o que a mensagem não disse.", "Você se pega contando as horas. Aproveite a sensação sem fazer planos.", "Rever um defeito com humor muda a noite de vocês.", "Quem some e volta precisa explicar, e você pode não querer ouvir.", "Um cheiro conhecido desarma o seu mau humor.", "Uma briga pequena traz um pedido grande escondido.", "Aceite o elogio sem devolver na mesma hora.", "Seu jeito tímido ou exagerado encanta alguém.", "Dividir o guarda-chuva vale mais que jantar caro.", "Você descobre que sente falta de gentileza, e não de intensidade.", "Dance com alguém, mesmo que seja na área de serviço.", "Uma promessa cumprida acende o que estava morno."],
  ["Seu bolso agradece quando você diz \"este mês não\".", "Uma cobrança indevida merece reclamação com protocolo.", "Alguém te ensina um truque de economia que funciona.", "Olhe para o que rende sem você perceber: ponto, milha, desconto.", "Uma compra bem feita dura mais que três impulsos.", "O orçamento pede uma linha chamada \"imprevistos\".", "Você percebe quanto custa dizer sim para todo mundo.", "Um curso barato se paga no primeiro serviço.", "Dinheiro calado também fala. Escute a fatura.", "Trocar de fornecedor, plano ou mercado vale a tentativa.", "Um presente feito por você impressiona mais que etiqueta.", "Comemore a parcela final com algo de graça."],
  ["Você resolve em uma tarde o que travou por semanas.", "Um pedido estranho do chefe esconde uma oportunidade.", "Alguém agradece por escrito. Guarde numa pasta.", "Dizer o prazo real protege a sua reputação.", "Seu café com a pessoa certa dura duas horas.", "Uma ideia rejeitada no passado volta com aplauso.", "O silêncio numa reunião diz que é a sua vez.", "Você cansa de fingir costume e pede treinamento.", "Um colega sai, e a vaga fica com o seu tamanho.", "Mostrar o rascunho cedo evita refazer tudo tarde.", "Um dia de folga bem tirado te faz render por três.", "Sua assinatura em algo importante enche o peito."],
  ["Uma manhã livre vale por um mês de intenção.", "O primeiro \"quero comprar\" ou \"quero ver\" muda o seu ânimo.", "Ideia boa aguenta pergunta difícil. Faça todas.", "Um erro público é menos grave do que parecia.", "Você simplifica e, de repente, todo mundo entende.", "Trabalhe em pé, na rua ou em outra mesa: a cabeça destrava.", "Descubra quem já tentou e pergunte onde doeu.", "O nome certo aparece na conversa mais boba.", "Largar um pedaço do plano salva o resto.", "Conte os dias trabalhados, e não os perfeitos.", "Um sócio ideal pode estar na sua lista de contatos.", "Assine o que fez, mesmo que ainda esteja torto."],
  ["O almoço queima, e a risada salva a tarde.", "Um primo distante aparece com novidade.", "Você entende o cansaço de quem te criou.", "A casa pede cor numa parede só.", "Uma foto no grupo rende conversa boa por dias.", "Colocar limite no volume, na hora ou na visita faz bem a todos.", "Alguém te chama pelo diminutivo, e você deixa.", "O sofá muda de lugar e o assunto também.", "Uma mala chega, uma mala sai, e o coração se ajusta.", "Escute a reclamação até o fim: pode ser saudade.", "Uma tradição boba merece continuar.", "Você vira a pessoa que resolve, e pode dividir esse posto."],
  ["Você passa em frente ao antigo endereço e não sente nada.", "Um ponto final pode ser escrito a lápis primeiro.", "Desapegar do nome é mais difícil que desapegar da coisa.", "O corpo avisa que acabou antes da cabeça.", "Uma música perde o poder de te derrubar.", "Alguém devolve um objeto, e a conta fecha.", "Você para de ensaiar resposta para conversa que não virá.", "Deixar ir também é uma forma de cuidado.", "Uma limpeza no celular limpa mais do que a memória dele.", "Virar a esquina assusta menos com alguém no telefone.", "Você percebe que já fez a parte mais difícil.", "Um recomeço sem anúncio é o que mais dura."],
  ["Um banho gelado, um alongamento ou uma gargalhada: escolha o seu susto bom.", "Dormir antes da meia-noite muda a sua cara.", "Seu joelho, estômago ou olho pede atenção sem drama.", "Trocar o elevador pela escada vira orgulho secreto.", "Uma hora sem falar te devolve a voz.", "Você nota que come com pressa e resolve sentar.", "Um hobby manual acalma mais que meditação forçada.", "Respire pelo nariz, solte pela boca, siga.", "Alguém te chama para um esporte. Vá sem saber jogar.", "Um não bem dado rende uma noite inteira de sono.", "Sol na pele e fruta na bolsa já mudam a tarde.", "Seu quarto pede escuro, silêncio e lençol limpo."],
  ["O pedágio, a parada e o pão na chapa fazem parte.", "Você encontra um conhecido no lugar mais improvável.", "Uma janela de ônibus resolve um pensamento antigo.", "O destino barato surpreende o caro.", "Aprenda a pedir água na língua de lá.", "Chuva no passeio vira a história preferida.", "Seu olhar de visitante enxerga beleza no centro da cidade.", "Uma pousada simples guarda a melhor conversa do ano.", "Vá com quem ri de pneu furado.", "Uma estação do ano combina mais com o seu destino. Pesquise.", "Leve um presente para quem te hospedar.", "Voltar para casa também é um pedaço bom da viagem."],
  ["Um esquema com setas resolve três páginas.", "Você acerta uma questão que antes pulava.", "Troque o professor, o canal ou o horário, e não o objetivo.", "Decorar cansa, entender diverte.", "Uma visita a museu vale por um capítulo.", "Um colega de estudo falta, e você ensina a si.", "Fazer resumo no espelho do banheiro funciona.", "Seu erro mais comum tem nome. Descubra.", "Uma palestra gratuita abre um caminho pago.", "Pausa de cinco minutos com janela aberta rende.", "Comece pela pergunta, e a resposta fica na cabeça.", "A curiosidade de criança volta com um experimento caseiro."],
  ["Um sorteio de amigo secreto te surpreende.", "Você acha a chave, o brinco ou a ideia perdida.", "Um não recebido te livra de uma cilada.", "A fila anda justamente quando você chega.", "Um olhar de cumplicidade com estranhos salva o dia.", "O plano B se mostra o melhor plano.", "Um animal na rua te escolhe para um carinho.", "Sua gargalhada atrai a mesa ao lado.", "Alguém paga um café para você, sem motivo.", "Você fala a coisa certa sem ter ensaiado.", "Uma mudança de assento muda a viagem.", "O número, a placa ou a música parece recado, e te faz sorrir."],
];
