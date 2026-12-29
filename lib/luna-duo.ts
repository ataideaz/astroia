// "Nós dois": textos do casal. Conteúdo pago, só no servidor.
// Tudo sem gênero: serve para todo tipo de casal. {n} = nome da outra pessoa ("essa pessoa" se não tiver).

/** Por signo, com "Você" ou o nome na frente: [como ama, como briga, o que conquista, o que precisa ouvir]. */
export const LOVE: string[][] = [
  [`ama no impulso e mostra com ação. Se sente falta, procura na hora.`, `fala no calor do momento e logo depois já esqueceu. Quem ouviu, nem sempre.`, `Um convite de última hora, com cara de aventura.`, `Eu topo. Vamos agora?`],
  [`ama com presença: toque, comida boa e constância. Demora a entrar e não gosta de sair.`, `se fecha e empaca. Quanto mais pressão, menos conversa.`, `Um jantar sem pressa e com o celular longe.`, `Eu não vou a lugar nenhum.`],
  [`ama conversando. Manda link, piada e áudio longo porque lembrou de você.`, `argumenta tudo, muda de assunto e faz graça para escapar.`, `Uma conversa que começa boba e vira madrugada.`, `Me conta mais, eu quero ouvir.`],
  [`ama cuidando. Lembra do remédio, do casaco e do que doeu.`, `fica em silêncio e espera que percebam. O silêncio já é a reclamação.`, `Colo, casa e uma lembrança de algo que só vocês sabem.`, `Eu vi o que você fez por mim.`],
  [`ama com brilho: elogia, defende e quer dividir o palco.`, `sente no orgulho. Um comentário na frente dos outros dói mais que a briga.`, `Um elogio específico, dito na frente de alguém.`, `Tenho orgulho de estar com você.`],
  [`ama resolvendo. Conserta, organiza e se adianta ao problema.`, `aponta o detalhe certo na hora errada e se cobra depois.`, `Uma tarefa a menos na lista, feita sem precisar pedir.`, `Deixa comigo, descansa.`],
  [`ama com gentileza e parceria. Quer decidir junto até o sabor da pizza.`, `evita o assunto para não criar clima, e ele cresce sozinho.`, `Um programa bonito, pensado com carinho.`, `Pode discordar de mim, está tudo bem.`],
  [`ama por inteiro ou não ama. Percebe tudo e repara no que não foi dito.`, `guarda, testa e solta a frase que atinge em cheio.`, `Um segredo contado só para os dois.`, `Você pode confiar em mim. Pergunta o que quiser.`],
  [`ama rindo e fazendo planos. Quer alguém para ir junto, não para segurar.`, `fala a verdade sem embalagem e depois quer mudar de ares.`, `Uma viagem, mesmo que seja até a cidade do lado.`, `Vai lá e me conta tudo depois.`],
  [`ama construindo. Mostra carinho com compromisso e hora cumprida.`, `fica no modo frio e trata a mágoa como problema de agenda.`, `Um plano de verdade, com data marcada.`, `Você não precisa dar conta de tudo.`],
  [`ama como quem escolhe a melhor amizade. Precisa de espaço para ter saudade.`, `se afasta e analisa de longe, como se fosse com outra pessoa.`, `Uma ideia diferente que ninguém mais proporia.`, `Gosto de você exatamente assim.`],
  [`ama com imaginação e entrega. Sente o seu humor antes do "oi".`, `some para dentro, se magoa em silêncio e espera passar.`, `Uma música, um filme com abraço, um gesto romântico sem motivo.`, `Pode sentir. Eu fico aqui.`],
];

/** Mensagem pronta para mandar, pelo signo da outra pessoa. */
export const SEND: string[] = [
  `Fecha a agenda um dia desses. Vou te levar em um lugar e não vou contar qual.`,
  `Reservei uma noite só nossa. Comida boa, sem pressa e sem celular.`,
  `Lembrei de uma coisa que você falou e ri aqui por dentro. Me liga mais tarde?`,
  `Eu reparo em tudo o que você faz por mim, mesmo quando não falo. Isso vale muito para mim.`,
  `Hoje contei de você para alguém e deu para ver o orgulho na minha cara.`,
  `Me passa uma tarefa sua desta semana. Eu faço, e você descansa.`,
  `Vamos escolher juntos uma coisa boa para este mês? Só nós dois.`,
  `Tem uma coisa que nunca te contei. Te conto pessoalmente.`,
  `Escolhe uma cidade no mapa. A gente dá um jeito de ir em 2027.`,
  `Sei que a semana está puxada. Já marquei um tempo para nós dois, com data e hora.`,
  `Gosto do seu jeito de pensar diferente. Me conta a última ideia maluca?`,
  `Ouvi uma música que é a nossa cara. Vou te mostrar, com abraço junto.`,
];

/** Pela distância entre os signos (0 a 6): [química em uma palavra, química, dia a dia e dinheiro, futuro]. */
export const BOND: string[][] = [
  [`Familiar`, `Vocês se reconhecem rápido, quase sem explicar. O risco é virar conforto demais: o que acende aqui é novidade, não intensidade.`, `Os dois gastam, descansam e se irritam parecido. Dividam as tarefas pelo que cada um tolera, porque os dois vão fugir da mesma.`, `Como vocês sonham parecido, decidir é fácil. Falta alguém fazendo a pergunta chata: chamem uma opinião de fora nas decisões grandes.`],
  [`Curiosa`, `A atração vem do estranhamento: "como alguém pensa assim?". Ela cresce quando há perguntas e some quando um tenta corrigir o outro.`, `Um acelera e o outro confere. No dinheiro isso é ótimo, desde que ninguém vire fiscal.`, `Vocês crescem um pelo outro, um passo de cada vez. Planos curtos, de três meses, funcionam melhor que promessas para dez anos.`],
  [`Leve`, `Começa na amizade e na risada. Para não virar só parceria, o romance precisa de hora marcada e um pouco de capricho.`, `A rotina de vocês tende a fluir. Cuidado só com o "depois a gente vê" nas contas.`, `Vocês combinam para construir coisas: uma viagem, um projeto, uma casa. Um objetivo em comum aproxima muito.`],
  [`Explosiva`, `Vocês se provocam, e isso esquenta. A mesma faísca que atrai também acende discussão, então o tom conta mais que o assunto.`, `Os dois querem mandar no ritmo da casa. Separem territórios: cada um decide sozinho em algumas áreas.`, `Vocês não deixam o outro se acomodar. Se aprenderem a brigar pelo mesmo lado, vão longe.`],
  [`Natural`, `O corpo e o humor se entendem sem esforço. Justamente por ser fácil, vale surpreender de vez em quando.`, `Os hábitos se encaixam. O perigo é ninguém falar do que incomoda, porque "está tudo bem".`, `A base é boa e aguenta mudança. Usem essa folga para arriscar um plano que sozinhos vocês adiariam.`],
  [`Magnética`, `Tem um mistério que não se resolve, e é isso que puxa. Vocês seguem se descobrindo mesmo depois de muito tempo.`, `Horários, gastos e jeito de descansar raramente batem. Combinado escrito evita metade das brigas.`, `O futuro de vocês depende de tradução: digam o que esperam com todas as letras, e revejam a cada mudança grande.`],
  [`Intensa`, `Opostos que se olham de frente. Um tem o que falta no outro, e isso atrai e irrita no mesmo dia.`, `Um puxa para a segurança e o outro para o movimento. O meio do caminho costuma ser a melhor decisão para os dois.`, `Vocês se completam quando param de tentar converter um ao outro. O plano bom é o que tem um pedaço de cada um.`],
];

/** Raio-x: áreas da relação e a força de cada uma pela distância entre os signos (1 a 5). */
export const XRAY: Array<{ name: string; by: number[]; text: [string, string, string] }> = [
  { name: "Conversa", by: [4, 3, 5, 3, 4, 2, 4], text: [`Aqui vocês precisam de legenda. Digam o óbvio e perguntem antes de concluir.`, `A conversa anda, mas trava em assunto delicado. Escolham a hora: com fome ou com sono, não.`, `Falar é o ponto forte de vocês. Usem isso para os assuntos difíceis, não só para os gostosos.`] },
  { name: "Química", by: [3, 3, 3, 5, 5, 4, 5], text: [`A chama é baixa e constante. Ela sobe com novidade.`, `A química existe e gosta de capricho. Saiam da rotina uma vez por mês.`, `Aqui pega fogo. Cuidem para não usar a química no lugar da conversa.`] },
  { name: "Carinho", by: [4, 3, 4, 2, 5, 3, 3], text: [`Vocês mostram amor em línguas diferentes. Perguntem: "o que te faz sentir amor de mim?".`, `O carinho aparece mais em gesto que em palavra. Reparem nos gestos, e falem também.`, `Vocês se acolhem fácil. É para cá que dá para voltar depois de um dia ruim.`] },
  { name: "Rotina", by: [4, 2, 4, 2, 4, 2, 3], text: [`O dia a dia é onde mais desencontra. Combinado simples e escrito salva a semana.`, `Funciona com ajustes. Revejam quem faz o quê de tempos em tempos.`, `Vocês dividem bem a vida prática. Não deixem que ela ocupe todo o espaço.`] },
  { name: "Planos", by: [4, 3, 5, 3, 4, 3, 4], text: [`Cada um olha para um lado. Comecem por um plano pequeno em comum.`, `Vocês querem coisas parecidas em ritmos diferentes. Ponham datas.`, `Olham para a mesma direção. Escolham um sonho e deem o primeiro passo ainda no começo do ano.`] },
];

/** As 14 palavras vistas na outra pessoa: [o que traz para a relação, como lidar]. */
export const SEEN: string[][] = [
  [`Com {n} por perto, você arrisca mais.`, `Quando a coragem vira pressa, peça um dia para pensar.`],
  [`{N} não desiste fácil, nem de vocês.`, `Bater de frente só reforça. Apresente a ideia e volte ao assunto depois.`],
  [`Mostra que se importa, mesmo sem jeito de dizer.`, `Dê segurança antes da cobrança e combine limites claros. Ciúme não é licença para controlar.`],
  [`Vocês riem de coisas que ninguém mais entenderia.`, `Piada na hora séria pode ser defesa. Diga: "agora eu preciso que seja sério".`],
  [`{N} baixa o volume quando o seu dia está alto.`, `Calma demais pode parecer descaso. Pergunte o que está passando por dentro.`],
  [`{N} percebe quando você não está bem antes de você falar.`, `Intuição também erra. Confirmem com uma pergunta, em vez de adivinhar.`],
  [`{N} puxa vocês para cima e pensa grande.`, `Quando o trabalho toma tudo, marque um tempo a dois e trate como compromisso.`],
  [`O amor aparece nos detalhes: na mensagem, no prato guardado, no abraço.`, `Quem cuida muito costuma esquecer de pedir. Pergunte do que {n} precisa.`],
  [`{N} te lembra de ter vida própria, e isso faz bem para os dois.`, `Combinem o que é espaço e o que é sumiço. A diferença é avisar.`],
  [`Se preocupa porque se importa, e pensa em tudo antes.`, `Não diga "relaxa". Diga "vamos ver isso juntos" e deem um passo só.`],
  [`Você sabe onde pisa: o que {n} fala é o que é.`, `Verdade também tem hora e tom. Peçam os dois.`],
  [`Com {n}, nada é morno. A vida de vocês tem história para contar.`, `Espere a onda baixar antes de responder. A emoção é real, o tamanho às vezes passa.`],
  [`{N} se valoriza e quer que você se valorize também.`, `O primeiro pedido de desculpa pode demorar. Abra a porta sem perder o que você pensa.`],
  [`{N} guarda os momentos de vocês com carinho.`, `Se o passado aparece demais, criem uma lembrança nova neste mês.`],
];

/** Cartas do casal: [nome, o que diz, o que fazer juntos]. A ordem é a mesma do navegador. */
export const PAIRCARDS: string[][] = [
  [`A Ponte`, `Existe um assunto em que cada um está de um lado. Ninguém precisa atravessar sozinho: o meio também é um lugar.`, `Cada um diz uma coisa que aceita mudar e uma que não aceita.`],
  [`O Ninho`, `2027 pede um canto de vocês. Pode ser uma casa, um ritual ou só a mesa do café sem telas.`, `Criem um ritual pequeno e repitam toda semana.`],
  [`A Fogueira`, `O calor existe, mas fogo sem lenha apaga. O que vocês faziam no começo e pararam de fazer?`, `Repitam o primeiro programa de vocês, do jeito que der.`],
  [`O Nó`, `Tem algo mal resolvido que volta com outro nome. Puxar com força aperta mais. Com paciência, ele solta.`, `Falem dele por 15 minutos com relógio, e parem quando acabar.`],
  [`O Jardim`, `O que vocês cuidam cresce, e o que ignoram também. Este é um ano para regar com pouco, todo dia.`, `Um elogio por dia, durante uma semana, sem repetir.`],
  [`A Janela`, `Vocês precisam de ar novo: gente, lugares, ideias. Casal que só se olha acaba sem assunto.`, `Façam algo que nenhum dos dois nunca fez.`],
  [`A Bússola`, `A pergunta não é se vocês se gostam, é para onde vão. Uma direção clara acalma os dois.`, `Escrevam separados três desejos para 2027 e depois comparem.`],["O Barco","Vocês estão no mesmo barco, mas cada um rema em um ritmo. Força não resolve: o que falta é combinar o compasso.","Escolham uma decisão da semana e tomem juntos, do começo ao fim."],["A Dança","Às vezes um conduz, às vezes o outro. O tropeço vem quando os dois querem conduzir a mesma música.","Hoje um decide tudo no programa. Na próxima vez, o outro."],["O Cobertor","Amor também é descanso. Nem toda noite precisa de programa, conversa séria ou solução.","Uma noite sem planos e sem telas, só para ficar perto."],["O Bilhete","Tem algo bonito que você pensa e não fala, achando que já é óbvio. Para quem ama, ouvir faz diferença.","Cada um escreve um bilhete e esconde para o outro achar."],["O Mapa","Vocês já passaram por muito caminho juntos, mesmo que pareça pouco. Lembrar do trajeto ajuda a escolher a próxima curva.","Contem um para o outro o dia em que perceberam que gostavam."]];

/** Momento do casal: [título, texto para 2027]. A ordem é a mesma do navegador. */
export const PHASE: string[][] = [
  [`Vocês estão se conhecendo`, `Em 2027, troque a pergunta "será que gosta de mim?" por "eu gosto de quem eu sou com {n}?". Repare mais na constância do que na intensidade.`],
  [`Vocês estão namorando`, `2027 é um bom ano para sair do automático e falar de futuro sem peso. Não precisa ser aliança: pode ser uma viagem com data.`],
  [`Vocês dividem a vida`, `Quem divide casa e boleto esquece de dividir o resto. Em 2027, o assunto é voltar a ser casal, e não só uma boa equipe.`],
  [`Vocês vão e voltam`, `Se a história repete, repare no ponto em que ela quebra. Em 2027, voltar só vale a pena com um combinado novo. E está tudo bem se a resposta for seguir separado.`],
];

/** O que agrada a outra pessoa no mês, pela área que está em foco para ela (casas 1 a 12). */
export const PLEASE: string[][] = [
  ["um elogio e espaço para decidir por conta própria","ouvir \"vai, eu apoio\"","ser prioridade por uma noite inteira"],
  ["segurança: gastos combinados e um mimo que dure","comida boa e nenhuma surpresa na conta","ouvir o quanto vale para você"],
  ["conversa boa, mensagens no meio do dia e um passeio perto","alguém que escute a história inteira","um recado curto deixado no espelho"],
  ["ficar em casa, comida gostosa e colo","um domingo sem visita","ajuda com um assunto da família"],
  ["diversão, flerte e um convite inesperado","rir até a barriga doer","um beijo fora de hora"],
  ["ajuda prática, sem precisar pedir","uma noite bem dormida e a pia vazia","alguém que cuide do jantar"],
  ["presença inteira e decisões tomadas a dois","ouvir \"o que você acha?\" antes da decisão","um programa escolhido em conjunto"],
  ["uma conversa honesta e paciência com o silêncio","um segredo guardado com cuidado","saber que pode desabar perto de você"],
  ["planejar uma viagem ou aprender algo com você","um dia em lugar novo","um sonho grande levado a sério"],
  ["apoio no trabalho e compreensão com o cansaço","ouvir \"tenho orgulho de você\"","uma folga planejada com antecedência"],
  ["sair com amigos junto com você","liberdade para um programa sem você, sem cara feia","uma ideia maluca aceita na hora"],
  ["descanso, pouca cobrança e um abraço demorado","uma noite quieta, sem ter que explicar nada","luz baixa, música calma e ninguém com pressa"],
];

/** Encontros por elemento: fogo, terra, ar, água. */
export const DATES: string[][] = [
  [`Noite de karaokê, mesmo desafinando`, `Subir em um lugar alto para ver o pôr do sol`, `Uma competição boba: boliche, fliperama ou jogo de tabuleiro valendo massagem`, `Sair sem destino e parar no primeiro lugar com luz bonita`],
  [`Cozinhar a quatro mãos uma receita que nenhum dos dois sabe`, `Feira ou mercado, com cada um escolhendo uma surpresa para o outro provar`, `Piquenique com toalha, fruta e celular desligado`, `Noite de massagem em casa, com cronômetro para ser justo`],
  [`Livraria ou sebo: cada um escolhe um livro para o outro`, `Um café com 10 perguntas que vocês nunca fizeram`, `Exposição, peça ou show de alguém desconhecido`, `Maratona de vídeos antigos que marcaram cada um`],
  [`Filme com abraço, sala no escuro e pipoca doce`, `Ver a água: praia, rio, lago ou só a chuva da janela`, `Montar a trilha sonora do casal, uma música de cada vez`, `Rever fotos antigas e contar o que cada um pensava naquele dia`],
];

/** Desafio de 7 dias. */
export const WEEK: string[][] = [
  ["Mandar uma mensagem no meio do dia só para dizer algo bom","Deixar um bilhete escondido onde só o outro vai achar","Mandar uma foto antiga de vocês, sem legenda"],
  ["Perguntar \"como foi o seu dia?\" e ouvir sem dar conselho","Perguntar qual foi a melhor parte do dia e contar a sua","Ouvir por 10 minutos, sem interromper nenhuma vez"],
  ["Fazer uma tarefa que costuma ser do outro","Preparar o café do outro do jeito que o outro gosta","Resolver uma pendência chata a quatro mãos"],
  ["Jantar sem telas","Meia hora de música, sem celular","Caminhar de mãos dadas até a esquina e voltar"],
  ["Contar uma lembrança boa de vocês","Dizer três coisas que você admira no outro","Contar o que você pensou no primeiro encontro"],
  ["Pedir algo que você quer, com clareza e carinho","Pedir desculpa por uma coisa pequena","Dizer \"não\" a algo com jeito e explicar o porquê"],
  ["Marcar o próximo encontro, com data e hora","Escolher juntos um sonho para 2027","Combinar um dia do mês que será sempre de vocês"],
];
