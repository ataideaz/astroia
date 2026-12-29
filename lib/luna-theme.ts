// Textos pagos próprios de cada tema. REGRA: nenhuma frase se repete no mesmo resultado. Só no servidor.
// Ordem das caixas: Amor, Dinheiro, Carreira, Projetos, Família, Virada, Bem-estar, Viagens, Estudos, Sorte.

/** Duas partes só do tema raspado: [título, opções]. */
export const THEME_MORE: Array<Array<[string, string[]]>> = [
  [
    ["Se o coração está livre", ["Troque o aplicativo por um lugar onde você vai toda semana. Rosto conhecido vira conversa.", "Conte para um amigo que você quer conhecer alguém. Muita história começa assim.", "Repare em quem já está por perto e você tratou como paisagem.", "Vá ao encontro sem entrevista pronta. Curiosidade seduz mais que currículo."]],
    ["Se já tem alguém", ["Revejam um combinado antigo que já não serve para os dois.", "Troquem o \"tudo bem\" automático por uma pergunta de verdade no jantar.", "Façam uma coisa pela primeira vez, mesmo que seja um prato novo.", "Lembrem em voz alta por que escolheram um ao outro."]],
  ],
  [
    ["Por onde ele entra", ["Um serviço que você faz de favor pode virar cobrança justa.", "Cliente ou patrão antigo tende a render mais que porta nova.", "Uma habilidade parada, como cozinhar, consertar ou traduzir, tem comprador.", "Reembolso, bônus ou valor esquecido: vale procurar no seu nome."]],
    ["Por onde ele escapa", ["Nas entregas de comida dos dias cansados. Deixe algo pronto na geladeira.", "Nos presentes comprados em cima da hora.", "Nas parcelas pequenas que, somadas, parecem um aluguel.", "No \"eu pago, depois a gente acerta\" que nunca se acerta."]],
  ],
  [
    ["Com quem decide", ["Leve solução junto com o problema, mesmo que incompleta.", "Peça uma conversa curta, com dia e hora, em vez de esperar o corredor.", "Fale em resultado e número. Esforço ninguém vê, efeito sim.", "Pergunte qual é a prioridade do ano e ligue o seu trabalho a ela."]],
    ["Com os colegas", ["Dê crédito em público. Volta para você em dobro.", "Combine quem faz o quê antes de começar, não no meio da confusão.", "Procure a pessoa quieta do time: ela sabe onde está o nó.", "Diga até onde você vai, com gentileza e sem justificar demais."]],
  ],
  [
    ["O primeiro passo", ["Escreva em uma linha o que é e para quem serve.", "Separe o que dá para fazer hoje, sem comprar nada.", "Escolha um nome provisório. Coisa com nome existe.", "Mostre um rascunho para alguém que não tenha medo de te criticar."]],
    ["O que segura a ideia de pé", ["Uma data no calendário, com alguém sabendo dela.", "Um caderno só para isso, longe das listas de mercado.", "Um tamanho menor do que a sua empolgação pede.", "Descanso marcado, para a empolgação não virar abandono."]],
  ],
  [
    ["Com quem mora perto", ["Uma tarefa trocada de mãos alivia a casa inteira.", "Um horário sem televisão abre conversas que não cabiam.", "Pedir silêncio não é rejeitar ninguém. Explique e feche a porta.", "Comemorar uma bobagem juntos muda o ar do corredor."]],
    ["Com quem está longe", ["Mande um áudio contando o seu dia, sem assunto importante.", "Marque uma chamada de vídeo com hora para acabar.", "Pergunte de uma história antiga. Os mais velhos adoram contar.", "Aceite que saudade e alívio podem morar juntos."]],
  ],
  [
    ["O que já pode ir embora", ["A culpa por algo que você resolveu com a cabeça que tinha na época.", "O grupo, a senha ou o objeto que só te lembra de quem você era.", "A esperança de uma explicação que não vai chegar.", "O papel de quem sempre aguenta."]],
    ["O que nasce no espaço vazio", ["Tempo. No começo assusta, depois você defende com unhas e dentes.", "Um gosto novo, que não cabia na vida anterior.", "Gente que te conhece por agora, e não pelo que passou.", "Uma vontade simples, dessas que você tinha esquecido."]],
  ],
  [
    ["No corpo", ["Solte os ombros agora. Era ali que você guardava a semana.", "Alongar ao acordar muda o tom do dia inteiro.", "Troque um café da tarde por água e uma volta no quarteirão.", "Dance uma música inteira na cozinha. Conta como exercício."]],
    ["Na cabeça", ["Escolha um horário para se preocupar. Fora dele, anote e siga.", "Silencie os grupos que te deixam pior do que antes.", "Conte o que pesa para alguém que saiba ouvir. Se pesar demais, procure um profissional.", "Termine o dia lembrando de uma coisa que deu certo."]],
  ],
  [
    ["O passeio que combina com você agora", ["Um lugar para onde se vai de ônibus e se volta com assunto.", "Um destino com água, nem que seja a cachoeira da cidade vizinha.", "Uma cidade pequena, dessas com praça, igreja e doce caseiro.", "Um fim de semana com o relógio guardado na gaveta."]],
    ["Na bagagem", ["Leve menos roupa e mais curiosidade.", "Guarde espaço para uma lembrança feita à mão.", "Ponha um caderno: o que você escreve longe de casa vale ouro.", "Deixe a culpa por folgar no portão."]],
  ],
  [
    ["Para a matéria entrar", ["Leia, feche o livro e conte para a parede o que ficou.", "Comece pela parte difícil, enquanto a cabeça está fresca.", "Faça perguntas nas margens, como quem conversa com o autor.", "Repita no dia seguinte e na semana seguinte. É a revisão que fixa."]],
    ["Para não desistir", ["Risque um calendário a cada dia cumprido. A corrente te segura.", "Ache uma dupla para trocar cobranças com carinho.", "Lembre para que serve: escreva o motivo na primeira página.", "Perdoe o dia perdido no dia seguinte, e não no mês que vem."]],
  ],
  [
    ["Onde ela costuma aparecer", ["Num grupo novo, daqueles em que você quase não foi.", "Num erro de caminho que termina em boa surpresa.", "Num trabalho feito com gosto, visto pela pessoa certa.", "Numa gentileza antiga que volta com outro rosto."]],
    ["Como abrir a porta para ela", ["Conte em voz alta o que você deseja. Ninguém ajuda segredo.", "Ande com quem comemora as suas vitórias.", "Deixe um espaço vazio na agenda: surpresa precisa de lugar.", "Tente de novo aquilo que deu errado por detalhe."]],
  ],
];

/** Por que marcar cada dia, dentro do tema. */
export const THEME_DAY: string[][] = [
  ["marque o encontro que você vem adiando", "um olhar diferente pode render conversa", "bom para dizer \"gosto de você\" sem ensaio", "faça as pazes, se ainda valer a pena", "vista o que te faz sentir desejo de ser você"],
  ["negocie um preço ou um prazo", "confira a fatura com calma e uma bebida quente", "boa data para guardar a primeira parte", "ofereça o que você sabe fazer", "decida aquela compra grande de cabeça fria"],
  ["agende a conversa sobre salário ou função", "apresente uma proposta", "envie o currículo ou o portfólio", "recuse uma tarefa que não é sua", "conte uma conquista para quem importa"],
  ["coloque a ideia na rua, mesmo pequena", "registre o nome, a página ou o caderno", "elimine uma etapa que só enfeita", "chame alguém para testar", "comemore a primeira parte pronta"],
  ["reúna quem você ama em volta de comida", "resolva um conserto da casa", "peça ou aceite um perdão de família", "visite um lugar da sua infância", "monte um álbum, de papel ou no celular"],
  ["feche uma conta, uma conversa ou uma gaveta", "tome a decisão que já está tomada por dentro", "doe o que ocupa lugar", "mude um caminho de todo dia", "diga adeus com gratidão"],
  ["faça aquele exame ou aquela consulta de rotina", "durma mais cedo sem negociar", "comece uma caminhada curta", "tire um dia sem notícias", "cozinhe algo colorido para você"],
  ["compre a passagem ou marque a carona", "saia da cidade por algumas horas", "pesquise um destino que ninguém sugeriu", "reveja um lugar que mudou você", "tire o documento de viagem que falta"],
  ["faça a inscrição", "apresente um trabalho ou uma ideia", "tire a dúvida que você tem vergonha de ter", "comece o livro da cabeceira", "faça uma simulação valendo para você"],
  ["aceite o convite inesperado", "mande a mensagem para quem parece inalcançável", "participe de um sorteio entre amigos ou de um concurso cultural", "apareça num lugar novo", "peça uma indicação"],
];

/** Dica de cada mês no gráfico, do mês mais forte ao mais calmo. */
export const THEME_TIP: string[][] = [
  ["o auge do seu coração no ano.", "clima ótimo para declarar o que sente.", "vontade de estar junto acima da média.", "bom para encontros sem pressa.", "carinho em gestos do dia a dia.", "conversas doces rendem mais que promessas.", "o afeto pede capricho nos detalhes.", "tempo de cuidar do que já existe.", "bom para matar saudade de amigos também.", "o amor-próprio fala mais alto.", "coração em repouso, juntando fôlego.", "mês quieto, ideal para entender o que você quer."],
  ["o auge do seu bolso no ano.", "negociações andam com facilidade.", "bom para cobrar o que te devem.", "o seu trabalho tende a ser mais valorizado.", "contas pedem só um ajuste fino.", "bom para comparar preços e planos.", "economia pequena faz diferença.", "tempo de organizar papéis e senhas.", "gastos previsíveis, sem sustos na agenda do céu.", "bom para aprender sobre dinheiro.", "cofrinho em silêncio, crescendo devagar.", "mês neutro, bom para manter o combinado."],
  ["o auge do seu trabalho no ano.", "sua palavra pesa nas decisões.", "bom para pedir retorno.", "gente influente repara em você.", "projetos em equipe fluem.", "bom para aprender uma ferramenta nova.", "ritmo estável, entregas em dia.", "tempo de arrumar processos.", "bom para ouvir mais do que falar em reunião.", "a vida fora do trabalho pede espaço.", "bastidores: prepare o próximo salto.", "mês de tirar férias ou desacelerar sem culpa."],
  ["o auge da sua iniciativa no ano.", "começos ganham tração.", "ideias encontram quem apoie.", "bom para testar em pequena escala.", "o plano pede só um empurrão.", "bom para corrigir a rota.", "constância vale mais que velocidade.", "tempo de estudar o que já existe.", "bom para cortar excesso.", "a ideia amadurece no fundo da cabeça.", "pausa criativa, sem abandono.", "mês de rascunho, não de estreia."],
  ["o auge da sua casa no ano.", "reuniões de família com mais calor.", "bom para resolver um mal-entendido.", "o lar pede mudança gostosa.", "visitas trazem boas histórias.", "bom para dividir melhor as tarefas.", "convivência tranquila.", "tempo de cuidar do seu canto.", "cada um no seu ritmo, e tudo certo.", "bom para mandar notícias.", "laços firmes, mesmo com distância.", "mês em que a casa só pede sossego."],
  ["o auge das suas mudanças no ano.", "decisões difíceis ficam mais claras.", "bom para dizer o que estava engolido.", "coragem para virar a página.", "o velho hábito perde a graça.", "bom para pedir ajuda e se apoiar.", "transição suave, um passo por semana.", "tempo de arrumar armários e pensamentos.", "o que fica mostra o seu valor.", "bom para colher o alívio.", "terra firme depois da travessia.", "mês estável, sem nada para encerrar."],
  ["o auge do seu autocuidado no ano.", "o corpo responde rápido a bons hábitos.", "disposição para se mexer.", "sono e humor caminham juntos.", "bom para comer com mais cor.", "tempo de ajustar horários.", "energia constante, sem picos.", "bom para uma tarde de folga.", "respirar fundo já ajuda.", "a cabeça pede menos tela.", "recolhimento gostoso, manta e chá.", "mês de manutenção: siga o que já funciona."],
  ["o auge da sua vontade de estrada no ano.", "roteiros se resolvem quase sozinhos.", "bom para conhecer gente de outro lugar.", "passeios curtos rendem muito.", "a curiosidade abre portas.", "bom para juntar dinheiro da viagem.", "explore a sua própria cidade.", "tempo de rever fotos e sonhar.", "bom para planejar com antecedência.", "viaje por livros e filmes.", "pés no chão, mapa na parede.", "mês de ficar, e aproveitar a sua cama."],
  ["o auge da sua cabeça no ano.", "a memória está do seu lado.", "bom para provas e entrevistas.", "conteúdo difícil parece mais claro.", "aulas e conversas se completam.", "bom para revisar com calma.", "ritmo de formiguinha, e funciona.", "tempo de organizar o material.", "bom para aprender na prática.", "leituras leves caem melhor.", "a mente arquiva o que já aprendeu.", "mês de recreio: deixe o assunto assentar."],
  ["o auge do seu brilho no ano.", "coincidências boas em série.", "convites aparecem sem esforço.", "bom para se expor um pouco mais.", "o bom humor atrai companhia.", "pequenas vitórias em sequência.", "bom para agradecer e retribuir.", "tempo de semear contatos.", "a sorte pede um empurrãozinho seu.", "bom para rir do que deu errado.", "encanto discreto, para quem repara.", "mês simples, em que o comum já é presente."],
];

/** Mais jeitos de a palavra estourada entrar na história. {t}/{T} = tema. [palavra][3 opções] */
export const WORD_MORE: string[][] = [
  ["{T}, você vai na frente e os outros criam ânimo de te seguir.", "O medo existe {t} como em todo mundo. A diferença é que você não entrega o volante a ele.", "Guarde um pouco dessa bravura para recuar {t} quando for preciso."],
  ["{T}, um \"não\" recebido vira combustível. Só confira se o destino ainda é o que você quer.", "O que chamam de cabeça dura {t}, você chama de palavra dada.", "Experimente mudar uma opinião {t}. A sua firmeza continua inteira."],
  ["{T}, a comparação aparece antes do pensamento. Respire e volte para a sua história.", "Dizer \"fiquei com medo de perder\" muda qualquer conversa {t}.", "O alarme toca alto {t}, mas nem todo barulho é incêndio."],
  ["Você desarma o clima pesado {t} com uma frase só.", "{T}, rir de si é talento. Rir para esconder é cansaço.", "A sua leveza {t} faz as pessoas confiarem mais rápido."],
  ["{T}, a sua respiração lenta organiza quem está em volta.", "Você espera {t} sem se desesperar, e isso é raro.", "Cuidado para não chamar de paciência {t} o que já é desistência."],
  ["{T}, um arrepio pequeno te poupa de um erro grande.", "Você lê as entrelinhas {t}. Pergunte antes de tomar a leitura como certa.", "O seu radar funciona melhor {t} quando você dorme bem."],
  ["{T}, você enxerga a escada onde os outros veem parede.", "Fome de crescer {t} combina com hora de parar e olhar o caminho.", "Conte com quem torce por você {t}. Subir em companhia cansa menos."],
  ["{T}, o seu jeito de lembrar das pequenas coisas é assinatura.", "Dar colo {t} é bonito. Pedir também.", "A sua ternura {t} amolece até quem chegou de braços cruzados."],
  ["{T}, porta aberta te faz ficar. Porta trancada te faz pular a janela.", "Você inventa o próprio jeito {t}, e ele costuma funcionar.", "Avise os seus passos {t}. Quem te ama só quer saber se você volta."],
  ["{T}, a sua imaginação corre maratona sem sair do lugar. Dê a ela uma tarefa pequena.", "Planejar {t} te acalma. Ensaiar tragédia, não.", "Uma coisa por vez {t}: é o remédio que a pressa não conhece."],
  ["{T}, com você ninguém precisa adivinhar, e isso é descanso.", "A verdade {t} entra melhor pela porta do carinho.", "Dizer \"errei\" {t} tem a mesma força de dizer \"discordo\"."],
  ["{T}, a sua emoção dá cor ao que seria só mais um dia.", "Espere uma noite antes de decretar o fim do mundo {t}.", "Quem te conhece {t} sabe: depois da tempestade vem uma boa história."],
  ["{T}, você tem uma régua alta, e ela te protege de pouca coisa.", "Aceitar ajuda {t} não diminui a sua coroa.", "Engolir em seco {t} cansa mais que admitir que sentiu."],
  ["{T}, o passado te visita com cheiro e música. Receba, sirva café e deixe ir.", "Você guarda o que foi bom {t}, e isso vira raiz.", "Faça hoje algo {t} de que você vai sentir falta amanhã."],
];

/** O melhor dia do casal em cada mês: uma ideia para cada um. */
export const COUPLE_DAY: string[] = [
  "vistam a melhor roupa, mesmo que seja para jantar na sala",
  "deixem os telefones em outro cômodo por uma noite",
  "contem um para o outro um medo e um desejo",
  "repitam uma foto antiga, na mesma pose",
  "acordem mais cedo só para tomar café sem correria",
  "escolham um filme que nenhum dos dois escolheria",
  "troquem massagem nos pés e uma fofoca boa",
  "vão a pé até um lugar aonde sempre foram de carro",
  "façam uma lista do que querem repetir em 2028",
  "convidem alguém querido e se lembrem de como é bom receber",
  "tomem banho de chuva, de mar ou de mangueira",
  "escrevam uma carta curta e leiam em voz alta",
  "cozinhem ao som das músicas da adolescência de cada um",
];
