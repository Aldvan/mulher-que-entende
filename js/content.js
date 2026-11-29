// Conteúdo da experiência "Mulher que Entende · Sala Secreta 21h30".
// Personagens, ofertas e números são FICTÍCIOS. Nada aqui é recomendação nem promessa de rentabilidade.

export const WOMEN = [
  { id: 'patty', name: 'Patty', job: 'Enfermeira', place: 'Corredor da UTI', bg: ['#0f3d3e', '#5aa7a0'],
    skin: '#8d5a3b', hair: '#1b1110', hairStyle: 'bun', outfit: '#2f8f83', pants: '#2f8f83', acc: ['scrubCap'],
    doubt: 'Recomecei depois de um golpe e guardei R$ 1.000. Dá pra ter um pedaço de algo lá fora com tão pouco?' },
  { id: 'ju', name: 'Ju', job: 'Barista', place: 'Café, fim de expediente', bg: ['#3b2418', '#c58b5e'],
    skin: '#f1c7a5', hair: '#6b3b1f', hairStyle: 'ponytail', outfit: '#f4efe6', pants: '#2b2b33', acc: ['apronBrown'],
    doubt: 'Juntei R$ 2.000 em um ano. Tenho medo de não conseguir tirar quando precisar.' },
  { id: 'gabi', name: 'Gabi', job: 'Fotógrafa freelancer', place: 'Estúdio de fotografia', bg: ['#1c1c2b', '#7a6fb0'],
    skin: '#c98e63', hair: '#2a1a12', hairStyle: 'curly', outfit: '#1f1f24', pants: '#3a3a48', acc: ['camera'],
    doubt: 'Tem mês sem cliente. Quanto posso deixar parado sem me apertar?' },
  { id: 'joana', name: 'Joana', job: 'Montadora de motos', place: 'Polo Industrial de Manaus', bg: ['#1e2a33', '#d9a03a'],
    skin: '#a86b45', hair: '#120c0a', hairStyle: 'long', outfit: '#2d4f73', pants: '#2d4f73', acc: ['hardHat', 'vest'],
    doubt: 'Se o dólar sobe, eu ganho? E se cai?' },
  { id: 'fran', name: 'Fran', job: 'Dona de confecção', place: 'Ateliê de costura', bg: ['#3a1f2e', '#c97a92'],
    skin: '#e8b48f', hair: '#8a3b22', hairStyle: 'short', outfit: '#c77d8f', pants: '#2e2a3d', acc: ['tape'],
    doubt: 'Qual parte do caixa é dos fornecedores e qual pode ficar presa por um tempo?' },
  { id: 'ana', name: 'Ana Sato', job: 'Servidora pública, 60 anos', place: 'Escritório em Brasília', bg: ['#20283a', '#8ea3c4'],
    skin: '#ecc9a3', hair: '#d8d4cf', hairStyle: 'bob', outfit: '#3b4a6b', pants: '#3b4a6b', acc: ['glasses'],
    doubt: 'Nos termos da oferta, quem assume cada obrigação?' },
  { id: 'fe', name: 'Fê', job: 'Recepcionista de pousada', place: 'Pousada em Florianópolis', bg: ['#123a4a', '#6cc3c9'],
    skin: '#d79f74', hair: '#3d2314', hairStyle: 'long', outfit: '#3f8fb0', pants: '#e9e3d6', acc: [],
    doubt: 'Na baixa temporada eu posso precisar do dinheiro antes do previsto. E aí?' },
  { id: 'dri', name: 'Dri', job: 'Designer', place: 'Estúdio de criação', bg: ['#2b1f3a', '#b48be0'],
    skin: '#7a4a30', hair: '#0e0a09', hairStyle: 'curly', outfit: '#e2a34a', pants: '#2c2c3a', acc: ['wheelchair'],
    doubt: 'Se eu trocar de celular, como recupero o acesso à minha carteira?' },
  { id: 'marta', name: 'Marta', job: 'Cozinheira', place: 'Cozinha profissional', bg: ['#2e2a26', '#e0c9a6'],
    skin: '#b97a52', hair: '#2a1a12', hairStyle: 'bun', outfit: '#f5f2ec', pants: '#2b2b30', acc: ['chefHat'],
    doubt: 'Onde eu confiro que a cota é mesmo minha?' },
  { id: 'iara', name: 'Iara', job: 'Agrônoma', place: 'Escritório de campo', bg: ['#1f3324', '#8fbf6a'],
    skin: '#9c6644', hair: '#0f0b0a', hairStyle: 'braid', outfit: '#6b7b3a', pants: '#4a4033', acc: ['fieldHat'],
    doubt: 'Como o câmbio mexe no resultado em reais?' },
  { id: 'bia', name: 'Bia', job: 'Dona de loja de plantas', place: 'Loja de plantas', bg: ['#173226', '#6fbf8e'],
    skin: '#f0c19c', hair: '#a8642f', hairStyle: 'ponytail', outfit: '#e9e1cf', pants: '#3a5a40', acc: ['apronGreen'],
    doubt: 'Qual regra diz quando eu posso resgatar?' },
  { id: 'helena', name: 'Helena', job: 'Médica', place: 'Consultório médico', bg: ['#1d3340', '#cfe3ea'],
    skin: '#e3b089', hair: '#3a2416', hairStyle: 'bob', outfit: '#2f5d7c', pants: '#2c3440', acc: ['whiteCoat', 'stethoscope'],
    doubt: 'Qual documento liga o token ao meu direito sobre a cota?' },
];

// Teste inicial (aquecimento, sem gabarito) e teste final: perguntas equivalentes por conceito.
export const PRE_TEST = [
  { concept: 'cota', q: 'Ter uma cota de um fundo de investimento significa…',
    options: ['Ter uma parte do fundo, do tamanho do número de cotas que você tem', 'Ter um valor fixo garantido para receber depois', 'Ser dono de tudo o que o fundo comprou'], correct: 0 },
  { concept: 'tokenizacao', q: 'Quando uma cota é “tokenizada”, o token…',
    options: ['Garante que o investimento vai valorizar', 'É a representação digital da cota; o direito está escrito nos documentos da oferta', 'É uma moeda nova que substitui o real'], correct: 1 },
  { concept: 'carteira', q: 'Uma carteira digital serve principalmente para…',
    options: ['Proteger o investimento contra quedas', 'Guardar notas e moedas no celular', 'Guardar o acesso (as chaves) que permite movimentar seus tokens'], correct: 2 },
  { concept: 'registro', q: 'Um registro em blockchain mostra…',
    options: ['Movimentações: o que foi transferido, para qual carteira e quando', 'Se o investimento é bom', 'Quanto você vai ganhar no futuro'], correct: 0 },
  { concept: 'risco', q: 'Simulação: o preço da cota em dólar fica igual, mas o dólar passa a valer menos em reais. Seu saldo em reais…',
    options: ['Fica igual, porque está registrado em blockchain', 'Cai', 'Sobe'], correct: 1 },
];

export const POST_TEST = [
  { concept: 'cota', q: 'Um fundo fictício tem 1.000 cotas e a Bia tem 10. Isso quer dizer que…',
    options: ['A Bia tem R$ 10 garantidos', 'A Bia decide sozinha o que o fundo compra', 'A Bia tem 1% do fundo e ganha ou perde nessa proporção'], correct: 2 },
  { concept: 'tokenizacao', q: 'A Helena recebeu 10 tokens de cotas. O que define os direitos dela?',
    options: ['Os documentos da oferta (regulamento, contrato) que ligam cada token a uma cota', 'O desenho do token no aplicativo', 'O próprio token, que garante lucro'], correct: 0 },
  { concept: 'carteira', q: 'A Dri perdeu o celular. O que mais importa para ela não perder o acesso aos tokens?',
    options: ['Comprar um celular do mesmo modelo', 'Ter a frase ou o processo de recuperação guardado em lugar seguro', 'Já ter mandado a senha para uma amiga no WhatsApp'], correct: 1 },
  { concept: 'registro', q: 'A Marta achou sua transação no registro público. O que ela pode concluir?',
    options: ['Que o ativo por trás é de boa qualidade', 'Que não pode mais ter perdas', 'Que os tokens foram transferidos para a carteira dela'], correct: 2 },
  { concept: 'risco', q: 'Simulação: a cota sobe 10% em dólar e o dólar cai 10% em reais. Em reais, o saldo fica…',
    options: ['Quase igual, um pouco abaixo do começo', '20% maior', 'Protegido, porque o registro impede perdas'], correct: 0 },
];

export const CONCEPT_LABEL = { cota: 'Cota', tokenizacao: 'Tokenização', carteira: 'Carteira', registro: 'Registro', risco: 'Risco' };

// As 5 rodadas: dúvida de uma personagem → treino lúdico → botão vermelho → pergunta do dia.
export const ROUNDS = [
  {
    concept: 'cota', who: 'patty', asker: 'ju', askerLine: 'E eu, com R$ 2.000, viro dona do quê, exatamente?', title: 'Rodada 1 · Cota', game: 'massinha',
    say: 'Toque na massinha para dividir. Um fundo junta o dinheiro de muita gente e é dividido em partes iguais. Cada parte é uma cota.',
    analogy: 'Pense numa massinha grande dividida em 100 pedaços iguais. Quem tem 1 pedaço tem 1% da massinha.',
    example: 'Exemplo fictício: o Fundo Horizonte tem 100 cotas. Com 1 cota, a Patty tem 1% do fundo. Se o fundo vale 20% menos, a cota dela também vale 20% menos.',
    limit: 'Limite da analogia: você não leva o pedaço para casa. A cota é um direito escrito no regulamento do fundo, não um objeto.',
    question: { q: 'A Patty tem cotas do Fundo Horizonte (fictício). Se o valor do fundo inteiro cair 20%, o que acontece com as cotas dela?',
      options: ['Ficam iguais, porque ela já pagou', 'Caem 20% também, porque são uma parte do fundo', 'Só as cotas das outras pessoas caem'], correct: 1,
      why: 'A cota é uma fração do fundo. Ela acompanha o fundo para cima e para baixo, na mesma proporção.' },
    retry: { q: 'Em outro dia, o fundo fictício subiu 5%. E as cotas da Patty?',
      options: ['Sobem 5% também', 'Ficam paradas', 'Sobem 50%'], correct: 0,
      why: 'Isso: a cota acompanha o fundo. Quando o fundo varia, cada cota varia junto.' },
  },
  {
    concept: 'tokenizacao', who: 'helena', asker: 'ana', askerLine: 'Passei a vida lendo documento oficial. O token substitui o regulamento?', title: 'Rodada 2 · Tokenização', game: 'carimbo',
    say: 'Arraste o pedaço de massinha até o carimbo. Tokenizar é criar uma representação digital da cota, que pode ser guardada e transferida pela internet.',
    analogy: 'É como o ingresso digital de um show: o QR code mostra que aquele lugar é seu.',
    example: 'Exemplo fictício: a Helena comprou 10 cotas e recebeu 10 tokens na carteira. O que ela tem direito de receber está nos documentos da oferta, que ligam cada token a uma cota. O token fica anotado numa rede (blockchain), e regras automáticas, chamadas de contrato inteligente, podem cuidar das transferências.',
    limit: 'Limite da analogia: se o show for cancelado, o QR code não faz o show acontecer. O token não garante lucro, não garante que dá para vender rápido e não prova sozinho que o ativo existe.',
    flips: [
      { front: 'Ter o token garante lucro?', back: 'Mito. O valor depende do ativo por trás, não do token.', ok: false },
      { front: 'O token prova sozinho que o ativo existe?', back: 'Mito. Quem mostra isso são os documentos, o custodiante e as auditorias.', ok: false },
      { front: 'O token ajuda a registrar quem é dono de cada cota?', back: 'Verdade. É para isso que ele serve.', ok: true },
    ],
    question: { q: 'Simulação: a empresa que emitiu a cota fechou as portas. O token continua na carteira da Helena. O que isso significa?',
      options: ['Que o dinheiro dela está garantido', 'Que o token some na mesma hora', 'Que o token continua existindo, mas o que ela recebe depende dos documentos e do ativo por trás'], correct: 2,
      why: 'O token é a representação. Os direitos estão nos documentos da oferta, e o valor depende do ativo. Por isso vale perguntar quem guarda o ativo e o que acontece se a empresa falhar.' },
    retry: { q: 'Onde a Helena deve procurar o que exatamente o token dá direito a receber?',
      options: ['Nos documentos da oferta (regulamento ou contrato)', 'No ícone do token', 'Nos comentários de uma rede social'], correct: 0,
      why: 'Isso: quem descreve o direito são os documentos da oferta.' },
  },
  {
    concept: 'carteira', who: 'dri', asker: 'gabi', askerLine: 'Eu guardo tudo na nuvem. Posso deixar a frase de recuperação lá?', title: 'Rodada 3 · Carteira', game: 'chaveiro',
    say: 'A carteira digital não guarda o investimento. Ela guarda as chaves que permitem movimentar os tokens. Ajude a Dri a escolher onde guardar a frase de recuperação.',
    analogy: 'É como um chaveiro: as chaves não são a casa, mas sem elas você não entra.',
    example: 'Exemplo fictício: a Dri trocou de celular. Como guardou a frase de recuperação em papel, num lugar seguro, recuperou o acesso aos tokens. Em carteiras guardadas por uma empresa (custódia), a recuperação segue o processo da empresa.',
    limit: 'Limite da analogia: chave perdida às vezes tem cópia; frase de recuperação perdida pode não ter. E a carteira não protege o investimento de cair.',
    question: { q: 'A Dri recebe uma mensagem: “mande sua frase de recuperação para liberar um bônus”. O que ela deve fazer?',
      options: ['Mandar, porque é rápido', 'Não mandar: quem tem a frase consegue mover os tokens da carteira', 'Mandar só metade das palavras'], correct: 1,
      why: 'A frase de recuperação é a chave mestra. Ninguém sério pede essa frase. Promessa de bônus é um sinal clássico de golpe.' },
    retry: { q: 'Outra situação: a carteira da Dri é guardada por uma empresa (custódia) e ela perdeu o celular. Qual é o caminho?',
      options: ['Seguir o processo oficial de recuperação da empresa, pelo canal oficial', 'Pedir ajuda a um perfil desconhecido que respondeu no Instagram', 'Considerar os tokens perdidos e esquecer'], correct: 0,
      why: 'Isso: na custódia, quem guarda a chave é a empresa, e a recuperação segue o processo dela, sempre pelo canal oficial.' },
  },
  {
    concept: 'registro', who: 'marta', asker: 'bia', askerLine: 'Se está registrado, quer dizer que é um bom negócio?', title: 'Rodada 4 · Registro', game: 'caderno',
    say: 'Um registro em blockchain é um caderno público: cada movimentação vira uma linha que todo mundo pode conferir e ninguém apaga. Encontre a linha da Marta.',
    analogy: 'É como o caderno de fiado da padaria, só que com cópia em muitos lugares e sem borracha.',
    example: 'Exemplo fictício: a Marta conferiu que 5 tokens foram para a carteira dela no dia 12, às 21h41.',
    limit: 'Limite da analogia: o caderno mostra que a movimentação aconteceu. Ele não mostra se o investimento é bom, se o ativo existe ou se vai render.',
    question: { q: 'Um vendedor diz: “Está na blockchain, então é seguro e vai render.” O que a Marta deve pensar?',
      options: ['Que o registro mostra movimentações, não a qualidade do investimento nem rendimento', 'Que estar na blockchain elimina o risco', 'Que a blockchain paga rendimento'], correct: 0,
      why: 'O registro anota quem tem o quê e quando mudou de mão. Qualidade, risco e rendimento vêm do ativo e dos documentos. Promessa de rendimento garantido é bandeira vermelha.' },
    retry: { q: 'O que a Marta consegue ver no registro público?',
      options: ['Se o ativo vai valorizar', 'Que 5 tokens foram para a carteira dela, e quando', 'Se a empresa é honesta'], correct: 1,
      why: 'Isso: o registro mostra a movimentação, com data e carteira.' },
  },
  {
    concept: 'risco', who: 'iara', asker: 'joana', askerLine: 'Se o dólar sobe, eu ganho? E se cai?', retryWho: 'fe', title: 'Rodada 5 · Risco', game: 'gangorra',
    say: 'Mexa nos controles. Seu saldo em reais depende de duas coisas: o preço da cota em dólar e quanto o dólar vale em reais. E ainda tem a hora em que dá para resgatar.',
    analogy: 'É como medir a massinha com uma régua que encolhe e estica: a massinha pode ficar igual e a medida mudar.',
    example: 'Simulação: R$ 1.000 numa cota em dólar. A cota sobe 10% e o dólar cai 10%: em reais você fica com cerca de R$ 990, antes dos custos.',
    limit: 'Limite da analogia: além do câmbio e do preço, existe o risco de liquidez (não conseguir resgatar quando precisa), o risco de crédito, o legal e o operacional.',
    question: { q: 'Simulação: a cota fica igual em dólar, mas o dólar passa a valer menos em reais. O registro em blockchain impediria a perda em reais?',
      options: ['Sim, o registro protege o valor', 'Não: o registro anota quem tem o quê, mas câmbio e preço do ativo continuam mexendo no valor', 'Só se a carteira for nova'], correct: 1,
      why: 'Câmbio, preço do ativo e registro são coisas diferentes. A tecnologia organiza a posse; ela não elimina riscos.' },
    retry: { q: 'Simulação: a Fê precisa do dinheiro hoje, mas a janela de resgate do fundo só abre no fim do trimestre. O que acontece?',
      options: ['Ela resgata na hora', 'Ela pode não ter o dinheiro disponível agora, mesmo que a cota tenha valor', 'O banco paga por ela'], correct: 1,
      why: 'Isso é risco de liquidez: ter valor não é o mesmo que ter dinheiro na mão quando precisa.' },
  },
];

export const PROFILE_QS = [
  { q: 'Quando você pode precisar desse dinheiro?', options: ['Em menos de 1 ano', 'Entre 1 e 5 anos', 'Daqui a mais de 5 anos'] },
  { q: 'Simulação: o valor cai 15% em um mês. Você…', options: ['Tiraria tudo na hora', 'Ficaria preocupada, mas esperaria', 'Ficaria tranquila e esperaria'] },
  { q: 'Qual é o objetivo principal?', options: ['Ter uma reserva para emergências', 'Um projeto daqui a alguns anos', 'Construir patrimônio no longo prazo'] },
];

export const PROFILES = [
  { key: 'conservadora', name: 'Conservadora', text: 'Você valoriza ter o dinheiro disponível e oscilar pouco. Investimentos que mudam muito de valor ou que demoram para resgatar podem tirar seu sono.' },
  { key: 'moderada', name: 'Moderada', text: 'Você aceita alguma oscilação em troca de buscar mais no médio prazo, desde que uma parte fique mais estável.' },
  { key: 'arrojada', name: 'Arrojada', text: 'Você tem tempo e estômago para quedas no caminho. Ainda assim, quedas podem acontecer e durar.' },
];

// Simulador de diversificação: 4 cenários de 10 anos, todos INVENTADOS.
export const SIM = {
  start: 1000,
  scenarios: [
    { name: 'O Brasil vai bem', brl: 0.70, usd: 0.10 },
    { name: 'O Brasil vai mal', brl: -0.10, usd: 0.60 },
    { name: 'O mundo vai mal', brl: 0.25, usd: -0.15 },
    { name: 'Tudo vai mal', brl: -0.20, usd: -0.25 },
  ],
};

export const GLOSSARY = [
  { term: 'Cota', def: 'Uma parte de um fundo de investimento. Quem tem cotas tem uma fração do fundo.', analogy: 'Um pedaço de uma massinha dividida em partes iguais.', limit: 'A cota é um direito escrito no regulamento, não um objeto que você leva para casa.', source: 'CVM, Portal do Investidor' },
  { term: 'Tokenização', def: 'Criar uma representação digital de um direito (por exemplo, uma cota) que pode ser guardada e transferida em rede.', analogy: 'Ingresso digital com QR code.', limit: 'O token não garante lucro, liquidez nem prova sozinho que o ativo existe.', source: 'Enunciado Hacklab Glina 2026' },
  { term: 'Carteira digital', def: 'Aplicativo ou serviço que guarda as chaves para movimentar seus tokens.', analogy: 'Um chaveiro.', limit: 'Frase de recuperação perdida pode não ter cópia; a carteira não protege contra quedas.', source: 'Enunciado Hacklab Glina 2026' },
  { term: 'Registro (blockchain)', def: 'Um livro de registros compartilhado onde cada movimentação fica anotada e não é apagada.', analogy: 'Caderno de fiado com cópias e sem borracha.', limit: 'Mostra movimentações, não a qualidade do investimento.', source: 'Guia do desafio' },
  { term: 'Risco', def: 'A chance de o resultado ser diferente do esperado, inclusive com perda. Inclui mercado, câmbio, liquidez, crédito, legal e operacional.', analogy: 'Medir a massinha com uma régua que encolhe e estica.', limit: 'Diversificar reduz o risco, mas não elimina.', source: 'CVM, Risco e a relação risco x retorno' },
  { term: 'Custodiante', def: 'Instituição que guarda o ativo (ou as chaves) em nome do investidor.', analogy: 'O guarda-volumes.', limit: 'Vale perguntar quem é e o que acontece se ele falhar.', source: 'Enunciado Hacklab Glina 2026' },
  { term: 'Liquidez', def: 'Facilidade de transformar o investimento em dinheiro, a um preço justo, quando você precisa.', analogy: 'A porta do resgate: às vezes ela só abre em certos dias.', limit: 'Ter valor não é o mesmo que ter dinheiro na mão.', source: 'CVM, Risco e a relação risco x retorno' },
  { term: 'Offshore', def: 'Investimento ou estrutura fora do país onde você mora. Não é sinônimo de ilegal: precisa ser declarado e seguir as regras.', analogy: 'Guardar parte das economias em outra “casa”, em outro país.', limit: 'Estar lá fora não protege de perdas e traz o risco do câmbio.', source: 'Enunciado Hacklab Glina 2026' },
  { term: 'Rede (blockchain)', def: 'O conjunto de computadores que mantém o registro compartilhado dos tokens.', analogy: 'Várias cópias do mesmo caderno, conferidas entre si.', limit: 'A rede guarda o registro, não garante o valor do que está registrado.', source: 'Enunciado Hacklab Glina 2026' },
  { term: 'Contrato inteligente', def: 'Um programa na rede que executa regras automaticamente, como transferir um token quando uma condição acontece.', analogy: 'Uma máquina de venda: colocou a moeda, sai o produto.', limit: 'Ele só faz o que foi programado; erro no programa ou no documento continua sendo risco.', source: 'Enunciado Hacklab Glina 2026' },
  { term: 'Diversificação', def: 'Dividir o dinheiro entre moedas e ativos diferentes para que uma queda não pese sozinha.', analogy: 'Não guardar todos os ovos na mesma cesta.', limit: 'Reduz o risco, não elimina. Em cenário ruim para tudo, ainda há perda.', source: 'CVM, Portal do Investidor' },
];

export const ASK_BEFORE = [
  'O que exatamente eu tenho? Qual documento descreve meu direito?',
  'Quando e como posso resgatar? Existe prazo ou janela?',
  'Quem guarda o ativo e as chaves, e o que acontece se essa empresa falhar?',
  'Quais são os custos e os riscos, inclusive o do câmbio?',
];

// Palavras novas: na primeira vez que aparecem nas rodadas, abre um cartão explicando.
// Frases mais longas vêm antes ("risco de liquidez" antes de "risco").
export const WORDS = [
  { id: 'risco-liquidez', term: 'Risco de liquidez', re: 'riscos? de liquidez', def: 'A chance de você precisar do dinheiro e não conseguir tirar na hora, ou só conseguir vendendo mais barato.', ex: 'A Fê precisa do dinheiro hoje, mas o fundo só deixa resgatar no fim do trimestre.' },
  { id: 'risco-credito', term: 'Risco de crédito', re: 'riscos? de crédito', def: 'A chance de quem deve te pagar (uma empresa, um banco) não pagar.', ex: 'Você empresta para a vizinha e ela some sem devolver.' },
  { id: 'risco-legal', term: 'Risco legal', re: 'o legal|risco legal', def: 'A chance de uma lei, regra ou contrato mudar ou não proteger você como esperava.', ex: 'Um país muda a regra e passa a cobrar um imposto novo sobre o investimento.' },
  { id: 'risco-operacional', term: 'Risco operacional', re: '(?:risco )?operacional', def: 'A chance de dar errado por falha de sistema, de pessoas ou de processo.', ex: 'O aplicativo cai no dia em que você precisa resgatar.' },
  { id: 'risco-cambio', term: 'Risco cambial', re: 'riscos? (?:de |do )?câmbio|risco cambial', def: 'A chance de perder (ou ganhar) só porque o valor do dólar em reais mudou.', ex: 'Sua cota fica igual em dólar, mas o dólar cai: em reais, você tem menos.' },
  { id: 'investimento-internacional', term: 'Investimento internacional', re: 'investimentos? internaciona(?:l|is)|investir (?:lá )?fora', def: 'Colocar parte do dinheiro em algo de outro país ou em outra moeda, como o dólar.', ex: 'Comprar uma cota de um fundo dos Estados Unidos.' },
  { id: 'offshore', term: 'Offshore', re: 'offshore', def: 'Investimento ou estrutura fora do país onde você mora. Não é ilegal: precisa ser declarado e seguir as regras.', ex: 'Uma conta de investimento aberta em outro país.' },
  { id: 'fundo', term: 'Fundo de investimento', re: 'fundos?(?: de investimento)?', def: 'Uma “vaquinha” organizada: o dinheiro de muita gente é juntado e um gestor aplica tudo seguindo regras escritas.', ex: 'O Fundo Horizonte (fictício) junta o dinheiro de mil pessoas.' },
  { id: 'cota', term: 'Cota', re: 'cotas?', def: 'Um pedaço do fundo. Quem tem cotas é dona de uma parte dele.', ex: 'O fundo tem 100 cotas; com 1 cota, você tem 1%.' },
  { id: 'ativo', term: 'Ativo', re: 'ativos?', def: 'Qualquer coisa que tem valor e pode ser comprada e vendida: imóvel, ação de empresa, ouro, dólar, cota de fundo.', ex: '“O ativo caiu” quer dizer que aquilo que você comprou passou a valer menos.' },
  { id: 'dolar-sobe', term: 'O dólar sobe / o dólar cai', re: 'dólar (?:sobe|subir|subiu|cai|cair|caiu|passa a valer menos)', def: 'Dólar sobe: é preciso mais reais para comprar 1 dólar. Dólar cai: é preciso menos.', ex: 'US$ 1 custava R$ 5 e passou a custar R$ 6: o dólar subiu. Quem tem dólar vê o saldo em reais aumentar.' },
  { id: 'cambio', term: 'Câmbio', re: 'câmbio', def: 'A troca de uma moeda por outra, e o preço dessa troca.', ex: 'Hoje US$ 1 = R$ 5 (número inventado). Esse é o câmbio do dia.' },
  { id: 'moeda', term: 'Moeda estrangeira', re: 'moedas?(?: estrangeiras?)?', def: 'Dinheiro de outro país: dólar, euro, iene…', ex: 'Ter parte da reserva em dólar é ter moeda estrangeira.' },
  { id: 'token', term: 'Token', re: 'tokens?', def: 'Uma representação digital de um direito, que pode ser guardada e transferida pela internet.', ex: 'Como um ingresso digital com QR code.' },
  { id: 'tokenizar', term: 'Tokenizar', re: 'tokeniza\\p{L}*', def: 'Transformar um direito (como uma cota) em token, para poder guardar e transferir em rede.', ex: 'A cota da Helena virou 10 tokens na carteira dela.' },
  { id: 'emissor', term: 'Emissor (empresa que emitiu)', re: 'emiti\\p{L}*|emissora?', def: 'Quem criou e ofereceu o investimento ou o token.', ex: 'A empresa que lançou a cota tokenizada.' },
  { id: 'oferta', term: 'Documentos da oferta', re: 'documentos? da oferta|termos da oferta', def: 'Os papéis oficiais que dizem o que você está comprando, seus direitos, custos e riscos.', ex: 'É ali que diz quanto e quando o token paga.' },
  { id: 'regulamento', term: 'Regulamento', re: 'regulamento', def: 'O documento com as regras do fundo: o que ele compra, custos, quando pode resgatar.', ex: 'É o “manual de regras” da vaquinha.' },
  { id: 'carteira', term: 'Carteira digital', re: 'carteiras?(?: digita(?:l|is))?', def: 'Aplicativo ou serviço que guarda as chaves para movimentar seus tokens. Não é o investimento em si.', ex: 'Como um chaveiro: sem as chaves você não entra em casa.' },
  { id: 'frase', term: 'Frase de recuperação', re: 'frases? de recuperação', def: 'Uma lista de palavras que devolve o acesso à carteira se você perder o celular. Quem tem a frase controla os tokens.', ex: 'Nunca mande para ninguém. Guarde em papel, num lugar seguro.' },
  { id: 'custodia', term: 'Custódia', re: 'cust[óo]di\\p{L}*', def: 'Quando uma instituição guarda o investimento (ou as chaves) em seu nome.', ex: 'Como um guarda-volumes: você confia em quem guarda.' },
  { id: 'contrato', term: 'Contrato inteligente', re: 'contratos? inteligentes?', def: 'Um programa na rede que cumpre uma regra sozinho, por exemplo transferir um token quando algo acontece.', ex: 'Como uma máquina de venda: colocou a moeda, sai o produto. Mas a regra só é tão boa quanto quem a escreveu.' },
  { id: 'rede', term: 'Rede', re: 'rede', def: 'O conjunto de computadores que guarda e confere o registro dos tokens.', ex: 'Várias cópias do mesmo caderno, conferidas entre si.' },
  { id: 'blockchain', term: 'Blockchain', re: 'blockchain', def: 'Um caderno digital compartilhado por muitos computadores, onde cada movimentação fica anotada e não se apaga.', ex: 'Como o caderno de fiado com cópias e sem borracha.' },
  { id: 'transacao', term: 'Transação', re: 'transaç(?:ão|ões)|movimentaç(?:ão|ões)', def: 'Uma movimentação: dinheiro ou token que saiu de um lugar e foi para outro.', ex: '5 tokens foram para a carteira da Marta às 21h41.' },
  { id: 'liquidez', term: 'Liquidez', re: 'liquidez', def: 'Facilidade de transformar o investimento em dinheiro, a um preço justo, quando você precisa.', ex: 'A poupança tem muita liquidez; um imóvel tem pouca.' },
  { id: 'resgate', term: 'Resgatar', re: 'resgat\\p{L}*', def: 'Pedir o dinheiro de volta do investimento.', ex: 'Alguns fundos só deixam resgatar em certas datas.' },
  { id: 'rentabilidade', term: 'Rentabilidade / render', re: 'rentabilidade|rendimentos?|render|rende', def: 'Quanto o investimento ganhou ou perdeu em um período, em %.', ex: 'Rendeu 5% num ano: R$ 1.000 viraram R$ 1.050. Ninguém pode garantir isso antes.' },
  { id: 'lucro', term: 'Lucro', re: 'lucros?', def: 'Ganhar mais do que colocou, depois dos custos.', ex: 'Colocou R$ 1.000, saiu com R$ 1.080 já com taxas: R$ 80 de lucro.' },
  { id: 'custos', term: 'Custos e taxas', re: 'custos|taxas?', def: 'O que você paga para investir: taxa de administração, corretagem, câmbio, impostos.', ex: 'Uma taxa de 2% ao ano come parte do que o investimento render.' },
  { id: 'risco', term: 'Risco', re: 'riscos?', def: 'A chance de o resultado ser diferente do esperado, inclusive com perda de dinheiro.', ex: 'Todo investimento tem algum risco; o que muda é o tamanho e o tipo.' },
  { id: 'diversificar', term: 'Diversificar', re: 'diversifica\\p{L}*', def: 'Dividir o dinheiro entre moedas e ativos diferentes, para uma queda não pesar sozinha.', ex: 'Parte em real, parte em dólar. Reduz o risco, não elimina.' },
  { id: 'perfil', term: 'Perfil de investidor', re: 'perfil(?: de investidora?)?', def: 'Seu jeito de lidar com risco: conservadora, moderada ou arrojada. Depende do prazo, do objetivo e de quanto você aguenta ver o valor cair.', ex: 'Quem vai precisar do dinheiro em 6 meses costuma ser conservadora.' },
  { id: 'reserva', term: 'Reserva de emergência', re: 'reservas?(?: de emergência| para emergências)?', def: 'Dinheiro guardado para imprevistos, que você consegue tirar rápido e sem perder valor.', ex: 'Uns meses de despesas num lugar seguro, antes de investir lá fora.' },
  { id: 'patrimonio', term: 'Patrimônio', re: 'patrimônio', def: 'Tudo o que você tem de valor, somado.', ex: 'Casa, carro, reserva e investimentos.' },
  { id: 'cenario', term: 'Cenário', re: 'cenários?', def: 'Uma situação imaginada (“e se…?”) para ver o que poderia acontecer. Não é previsão.', ex: 'Cenário: o dólar cai 10% em 10 anos.' },
];

// Curiosidades: a vida de cada uma (acesso opcional, fora do percurso de 15 min). Tudo fictício.
export const STORIES = {
  patty: { age: 34, city: 'Recife (PE)', life: 'Plantões de 12 horas na UTI, muitas vezes à noite. Cria a filha de 9 anos com a ajuda da mãe.', hard: 'O corpo cansa, os plantões mudam toda semana e sobra pouco tempo para pensar em dinheiro.', money: 'R$ 1.000 na conta corrente, parados. Depois de cair num golpe de “investimento garantido”, ficou com medo de tudo.', goal: 'Aprender a reconhecer golpe e entender se dá para começar com pouco.' },
  ju: { age: 26, city: 'Belo Horizonte (MG)', life: 'Abre o café às 6h e fecha às 15h. À noite faz curso de confeitaria.', hard: 'Salário apertado, gorjeta que varia e muitas horas de pé.', money: 'R$ 2.000 na “caixinha” do aplicativo do banco, juntados em um ano, de R$ 150 em R$ 150.', goal: 'Ter o próprio café um dia, sem perder o acesso ao dinheiro quando precisar.' },
  gabi: { age: 31, city: 'São Paulo (SP)', life: 'Fotografa casamentos e marcas. Edita fotos de madrugada.', hard: 'Renda de freelancer: tem mês ótimo e mês sem nenhum cliente.', money: 'Um pouco na poupança e o resto misturado com a conta da empresa. Equipamento comprado em dólar pesa no bolso.', goal: 'Separar a reserva dos meses fracos e entender o dólar, que mexe no preço das câmeras.' },
  joana: { age: 29, city: 'Manaus (AM)', life: 'Monta motos na linha de produção do Polo Industrial, em turnos.', hard: 'Trabalho repetitivo, metas de produção e o calor do galpão.', money: 'Poupança e um dinheiro em espécie guardado em casa, “para emergência”.', goal: 'Entender por que o dólar faz o preço das peças e das motos mudar e se isso tem a ver com ela.' },
  fran: { age: 45, city: 'Fortaleza (CE)', life: 'Dona de uma confecção com 6 costureiras. Vende para lojas do Nordeste.', hard: 'Caixa que entra e sai: tecido, salários, fornecedores, impostos.', money: 'Tudo na conta da empresa, misturado com o dinheiro dela. Não sabe quanto pode ficar parado.', goal: 'Separar o que é do negócio, montar a reserva e só depois pensar em investir lá fora.' },
  ana: { age: 60, city: 'Brasília (DF)', life: 'Servidora pública há 32 anos. Lê documentos oficiais o dia inteiro.', hard: 'Desconfia de tudo que é novo e vê muita propaganda de investimento confusa.', money: 'Tesouro Direto e poupança. Nunca teve nada fora do país.', goal: 'Entender quem responde por cada obrigação antes de colocar um real numa oferta digital.' },
  fe: { age: 23, city: 'Florianópolis (SC)', life: 'Recepcionista de pousada. No verão, trabalha dobrado; no inverno, a pousada esvazia.', hard: 'Renda de temporada: na baixa temporada, as horas e as gorjetas caem.', money: 'Conta digital, sem separar nada. O que sobra no verão vai embora no inverno.', goal: 'Guardar no verão para atravessar o inverno, sem ficar presa a um prazo de resgate.' },
  dri: { age: 33, city: 'Porto Alegre (RS)', life: 'Designer, usa cadeira de rodas e trabalha num estúdio de criação e de casa.', hard: 'Cidade pouco acessível e clientes que pagam com atraso.', money: 'Conta digital e um pouco em criptomoeda que um amigo indicou. Tem medo de perder o celular e o acesso.', goal: 'Entender como guardar a frase de recuperação e o que é a carteira digital de verdade.' },
  marta: { age: 52, city: 'Salvador (BA)', life: 'Cozinheira de restaurante há 20 anos. Comanda a cozinha no almoço e no jantar.', hard: 'Calor, pressa, pé no chão o dia todo e salário que não acompanha o preço das coisas.', money: 'Poupança e um “caderninho” onde anota tudo o que guarda.', goal: 'Saber onde conferir que um investimento digital é mesmo dela, como confere no caderninho.' },
  iara: { age: 38, city: 'Sorriso (MT)', life: 'Agrônoma, visita fazendas e trabalha num escritório de campo.', hard: 'Estradas longas, internet ruim e uma renda que acompanha a safra.', money: 'CDB do banco da cidade. Vê todo dia o dólar mexer no preço da soja.', goal: 'Entender como o câmbio mexe no resultado em reais, para ela e para o campo.' },
  bia: { age: 27, city: 'Curitiba (PR)', life: 'Abriu uma loja de plantas com a irmã. Cuida das vendas pela internet.', hard: 'Negócio novo, contas fixas e meses de venda fraca.', money: 'Um pouco na poupança e o resto no caixa da loja.', goal: 'Entender as regras de resgate antes de prender qualquer dinheiro.' },
  helena: { age: 41, city: 'Goiânia (GO)', life: 'Médica de família, atende num consultório e faz plantão no fim de semana.', hard: 'Agenda lotada, pouco tempo para estudar o que não é medicina e assédio de vendedores de investimento.', money: 'Previdência privada e fundos que o gerente indicou, sem saber bem o que tem.', goal: 'Entender que documento liga o token ao direito dela antes de assinar qualquer coisa.' },
};
// O que ela poderia mudar (simulação educativa, sem recomendação)
export const CHANGES = [
  { k: 'manter', label: 'Deixar como está', text: (w, s) => `Fica tudo como hoje. É simples, mas ${w.name} continua com tudo em real e sem saber o que faria se precisasse do dinheiro de repente.` },
  { k: 'reserva', label: 'Primeiro, separar a reserva', text: (w) => `${w.name} separa alguns meses de despesas num lugar seguro e fácil de resgatar. Com isso, uma emergência não obriga a vender um investimento na pior hora.` },
  { k: 'internacional', label: 'Estudar o primeiro investimento internacional', text: (w) => `${w.name} decide estudar o primeiro investimento internacional, com uma parte pequena que pode ficar parada. Antes de decidir, lê o regulamento e faz as perguntas da Lina: quando posso resgatar, quem guarda, quais custos e riscos, o que o token me dá de direito.` },
];
// Uma frase que a pessoa deve conseguir dizer no final, por conceito (guia do desafio)
export const FINAL_PHRASES = {
  cota: 'Cota é um pedaço de um fundo. Se o fundo vale menos, a minha cota também vale menos.',
  tokenizacao: 'O token representa a cota no digital. O que eu tenho direito está nos documentos da oferta, e o token não garante lucro nem resgate.',
  carteira: 'A carteira guarda as chaves dos meus tokens. A frase de recuperação eu não passo para ninguém.',
  registro: 'O registro em blockchain mostra que a movimentação aconteceu, não que o investimento é bom.',
  risco: 'Em reais, o resultado depende do preço do ativo e do câmbio. E posso não conseguir resgatar quando quiser.',
};
