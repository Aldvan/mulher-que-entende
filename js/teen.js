// Versão teen: as mesmas 12, aos 15-17 anos, numa escola pública. Linguagem e exemplos da idade.
// Tudo fictício. Nada aqui é recomendação nem promessa de rentabilidade.

export const TEEN_WOMEN = {
  patty: { age: 15, school: '1º ano, escola estadual em Recife', doubt: 'Ganhei R$ 100 de aniversário da minha avó. Dá pra ter um pedaço de alguma coisa lá fora com isso?' },
  ju: { age: 16, school: '2º ano, escola estadual em BH', doubt: 'Sou jovem aprendiz e ganho R$ 700. Se eu guardar, consigo tirar quando precisar?' },
  gabi: { age: 16, school: '2º ano, escola estadual em São Paulo', doubt: 'Faço foto de festa de 15 anos. Tem mês que entra, tem mês que não. Quanto posso deixar guardado?' },
  joana: { age: 17, school: '3º ano, escola técnica em Manaus', doubt: 'O fone que eu quero é importado. Se o dólar sobe, ele fica mais caro?' },
  fran: { age: 16, school: '2º ano, escola estadual em Fortaleza', doubt: 'Vendo brigadeiro no intervalo. Qual parte do dinheiro é pra comprar ingrediente e qual é minha?' },
  ana: { age: 17, school: '3º ano, escola pública em Brasília', doubt: 'Quando aparece um app oferecendo “investimento”, quem garante o quê?' },
  fe: { age: 15, school: '1º ano, escola estadual em Florianópolis', doubt: 'Trabalho na pousada da minha tia nas férias. E se eu precisar do dinheiro antes?' },
  dri: { age: 16, school: '2º ano, escola estadual em Porto Alegre', doubt: 'Se eu perder o celular, perco tudo o que tenho no app?' },
  marta: { age: 17, school: '3º ano, EJA em Salvador', doubt: 'Como eu confiro que uma coisa digital é minha mesmo?' },
  iara: { age: 16, school: '2º ano, escola do campo em Mato Grosso', doubt: 'Meu pai fala que o dólar mexe no preço da soja. Mexe no meu dinheiro também?' },
  bia: { age: 15, school: '1º ano, escola estadual em Curitiba', doubt: 'Se eu colocar meu dinheiro num lugar, quando posso tirar?' },
  helena: { age: 17, school: '3º ano, escola estadual em Goiânia, estudando para o vestibular', doubt: 'Um influencer vende “token que rende 10% por semana”. Isso existe?' },
};

export const TEEN_LOBBY = {
  h: 'E aí! Eu sou a Lina.',
  p1: 'Bora voltar no tempo? Imagina as doze com 15, 16, 17 anos, na escola pública, com a mesada, o Pix do bico e o salário de jovem aprendiz. Ninguém nunca explicou para elas o que é investir lá fora. Hoje você vai aprender junto com elas.',
  p2: 'Nada aqui é para você sair investindo amanhã. É para entender as palavras, cair menos em golpe e saber o que perguntar. Os números são inventados.',
};

// Sobrescreve textos das rodadas (mesma ordem: cota, token, carteira, registro, risco)
export const TEEN_ROUNDS = [
  {
    askerLine: 'E eu, que sou jovem aprendiz, viro dona do quê?',
    say: 'Toque na massinha para dividir. Um fundo é uma vaquinha: muita gente junta dinheiro e o total é dividido em partes iguais. Cada parte é uma cota.',
    analogy: 'É como a vaquinha da formatura dividida em 100 partes. Quem pagou 1 parte tem 1% da vaquinha.',
    example: 'Exemplo inventado: o Fundo Horizonte tem 100 cotas. Com 1 cota, a Patty tem 1% dele. Se o fundo perde 20% do valor, a cota dela também perde 20%.',
    limit: 'Onde a comparação para: você não leva o pedaço para casa. A cota é um direito escrito no regulamento do fundo.',
    question: { q: 'A Patty tem cotas de um fundo inventado. Se o fundo inteiro cair 20%, o que acontece com as cotas dela?', options: ['Ficam iguais, porque ela já pagou', 'Caem 20% também, porque são um pedaço do fundo', 'Só as cotas dos outros caem'], correct: 1, why: 'A cota é um pedaço do fundo. Sobe e desce junto com ele.' },
    retry: { q: 'Outro dia, o fundo subiu 5%. E as cotas da Patty?', options: ['Sobem 5% também', 'Ficam paradas', 'Sobem 50%'], correct: 0, why: 'Isso: a cota acompanha o fundo.' },
  },
  {
    askerLine: 'O token é tipo um print que prova que é meu?',
    say: 'Arraste o pedaço de massinha até o carimbo. Tokenizar é criar uma versão digital da cota, que dá para guardar e passar adiante pela internet.',
    analogy: 'É como o ingresso digital do show: o QR code mostra que aquele lugar é seu.',
    example: 'Exemplo inventado: a Helena comprou 10 cotas e recebeu 10 tokens no app. O que ela tem direito de receber está nos documentos da oferta. O token fica anotado numa rede (blockchain), e um contrato inteligente pode fazer as transferências sozinho.',
    limit: 'Onde a comparação para: se o show for cancelado, o QR code não faz o show acontecer. O token não garante lucro, não garante que dá para vender rápido e não prova sozinho que a coisa existe.',
    question: { q: 'Simulação: a empresa que criou a cota fechou. O token continua no app da Helena. E agora?', options: ['O dinheiro dela está garantido', 'O token some na hora', 'O token continua lá, mas o que ela recebe depende dos documentos e do que existe por trás'], correct: 2, why: 'O token é só a representação. O direito está nos documentos, e o valor depende do que está por trás.' },
    retry: { q: 'Onde a Helena descobre o que o token dá direito a receber?', options: ['Nos documentos da oferta (regulamento ou contrato)', 'No desenho do token', 'Nos comentários do vídeo do influencer'], correct: 0, why: 'Isso: quem diz o direito são os documentos.' },
  },
  {
    askerLine: 'Posso deixar a frase de recuperação no meu bloco de notas?',
    say: 'A carteira digital não guarda o dinheiro. Ela guarda as chaves que movimentam os tokens. Ajude a Dri a escolher onde guardar a frase de recuperação.',
    analogy: 'É como a senha da sua conta do jogo: sem ela, você perde a conta e tudo o que comprou.',
    example: 'Exemplo inventado: a Dri trocou de celular. Como tinha guardado a frase num papel, em casa, recuperou tudo. Se a carteira é guardada por uma empresa (custódia), a recuperação segue o processo da empresa.',
    limit: 'Onde a comparação para: senha de jogo às vezes tem “esqueci a senha”; frase de recuperação perdida pode não ter volta. E a carteira não impede o investimento de cair.',
    question: { q: 'Chega uma DM: “manda sua frase de recuperação que eu libero um bônus”. O que a Dri faz?', options: ['Manda, é rapidinho', 'Não manda: quem tem a frase consegue levar tudo da carteira', 'Manda só metade'], correct: 1, why: 'Ninguém sério pede a frase. Bônus fácil é golpe clássico.' },
    retry: { q: 'A carteira da Dri é guardada por uma empresa e ela perdeu o celular. O que fazer?', options: ['Seguir a recuperação oficial da empresa, pelo canal oficial', 'Aceitar ajuda de um perfil desconhecido nos comentários', 'Desistir e esquecer'], correct: 0, why: 'Isso: sempre pelo canal oficial.' },
  },
  {
    askerLine: 'Se tá na blockchain, é confiável?',
    say: 'O registro em blockchain é um caderno público: cada movimentação vira uma linha que todo mundo pode conferir e ninguém apaga. Encontre a linha da Marta.',
    analogy: 'É como o histórico do Pix: mostra que o dinheiro foi, para quem e quando. Só que todo mundo pode ver e ninguém consegue apagar.',
    example: 'Exemplo inventado: a Marta conferiu que 5 tokens chegaram na carteira dela no dia 12, às 21h41.',
    limit: 'Onde a comparação para: o histórico mostra que a transferência aconteceu. Não mostra se o investimento é bom nem se vai render.',
    question: { q: 'Um perfil diz: “tá na blockchain, então é seguro e rende”. O que a Marta pensa?', options: ['O registro mostra movimentações, não se o investimento é bom', 'Estar na blockchain elimina o risco', 'A blockchain paga rendimento'], correct: 0, why: 'O registro anota quem tem o quê. Qualidade e risco vêm do que está por trás. Promessa de rendimento garantido é bandeira vermelha.' },
    retry: { q: 'O que a Marta consegue ver no registro?', options: ['Se vai valorizar', 'Que 5 tokens foram para a carteira dela, e quando', 'Se a empresa é honesta'], correct: 1, why: 'Isso: data, carteira e quantidade.' },
  },
  {
    askerLine: 'Se o dólar sobe, meu fone importado fica mais caro?',
    say: 'Mexa nos controles. Em reais, o seu saldo depende de duas coisas: o preço da cota em dólar e quanto o dólar vale em reais. E ainda tem a hora em que dá para resgatar.',
    analogy: 'É como medir a massinha com uma régua que estica e encolhe: a massinha fica igual e a medida muda. É por isso que o fone importado muda de preço.',
    example: 'Simulação: R$ 100 numa cota em dólar. A cota sobe 10% e o dólar cai 10%: em reais você fica com uns R$ 99, antes das taxas.',
    limit: 'Onde a comparação para: além do câmbio e do preço, tem o risco de liquidez (não conseguir tirar quando precisa), de crédito, legal e operacional.',
    question: { q: 'Simulação: a cota fica igual em dólar, mas o dólar cai em reais. A blockchain impediria a perda em reais?', options: ['Sim, o registro protege', 'Não: o registro anota quem tem o quê, mas câmbio e preço continuam mexendo no valor', 'Só com celular novo'], correct: 1, why: 'Câmbio, preço e registro são coisas diferentes. A tecnologia não tira o risco.' },
    retry: { q: 'Simulação: a Fê precisa do dinheiro hoje, mas o fundo só deixa tirar no fim do trimestre. E aí?', options: ['Ela tira na hora', 'Ela pode ficar sem o dinheiro agora, mesmo a cota tendo valor', 'A escola paga'], correct: 1, why: 'Isso é risco de liquidez: ter valor não é ter dinheiro na mão.' },
  },
];

export const TEEN_PRE = [
  { concept: 'cota', q: 'Ter uma cota de um fundo é…', options: ['Ter um pedaço do fundo, do tamanho das cotas que você tem', 'Ter um valor garantido para receber depois', 'Ser dono de tudo o que o fundo comprou'], correct: 0 },
  { concept: 'tokenizacao', q: 'Quando uma cota vira token, o token…', options: ['Garante que vai valorizar', 'É a versão digital da cota; o direito está nos documentos da oferta', 'É uma moeda nova no lugar do real'], correct: 1 },
  { concept: 'carteira', q: 'Uma carteira digital serve principalmente para…', options: ['Proteger contra quedas', 'Guardar notas e moedas no celular', 'Guardar o acesso (as chaves) que movimenta seus tokens'], correct: 2 },
  { concept: 'registro', q: 'Um registro em blockchain mostra…', options: ['Movimentações: o que foi, para qual carteira e quando', 'Se o investimento é bom', 'Quanto você vai ganhar'], correct: 0 },
  { concept: 'risco', q: 'Simulação: a cota fica igual em dólar, mas o dólar vale menos em reais. Seu saldo em reais…', options: ['Fica igual, porque está na blockchain', 'Cai', 'Sobe'], correct: 1 },
];
export const TEEN_POST = [
  { concept: 'cota', q: 'Um fundo inventado tem 1.000 cotas e a Bia tem 10. Então…', options: ['A Bia tem R$ 10 garantidos', 'A Bia decide sozinha o que o fundo compra', 'A Bia tem 1% do fundo e ganha ou perde nessa proporção'], correct: 2 },
  { concept: 'tokenizacao', q: 'A Helena tem 10 tokens de cotas. O que define os direitos dela?', options: ['Os documentos da oferta, que ligam cada token a uma cota', 'O desenho do token no app', 'O próprio token, que garante lucro'], correct: 0 },
  { concept: 'carteira', q: 'A Dri perdeu o celular. O que mais importa para não perder os tokens?', options: ['Comprar o mesmo modelo de celular', 'Ter a frase ou o processo de recuperação guardado em lugar seguro', 'Já ter mandado a senha para uma amiga'], correct: 1 },
  { concept: 'registro', q: 'A Marta achou a transferência dela no registro público. O que ela pode concluir?', options: ['Que o investimento é bom', 'Que não pode mais perder', 'Que os tokens foram para a carteira dela'], correct: 2 },
  { concept: 'risco', q: 'Simulação: a cota sobe 10% em dólar e o dólar cai 10% em reais. Em reais, o saldo fica…', options: ['Quase igual, um pouco abaixo', '20% maior', 'Protegido pela blockchain'], correct: 0 },
];

export const TEEN_PROFILE_QS = [
  { q: 'Quando você vai precisar desse dinheiro? (formatura, curso, celular…)', options: ['Em menos de 1 ano', 'Entre 1 e 5 anos', 'Daqui a mais de 5 anos'] },
  { q: 'Simulação: o valor cai 15% em um mês. Você…', options: ['Tiraria tudo na hora', 'Ficaria com medo, mas esperaria', 'Ficaria de boa e esperaria'] },
  { q: 'Qual é o seu objetivo?', options: ['Ter uma reserva para imprevistos', 'Um plano daqui a alguns anos (curso, faculdade)', 'Começar a construir algo para o futuro'] },
];

// "E se ela tivesse aprendido aos 15?" — simulação fictícia, sem promessa de resultado.
// monthly: quanto poderia ter separado por mês desde os 16 (só soma, sem rendimento).
export const IF_LEARNED = {
  patty: { monthly: 30, was: 'Aos 30, caiu num golpe de “investimento garantido” e perdeu quase tudo o que tinha guardado.', could: 'Teria reconhecido a promessa de lucro garantido como bandeira vermelha e perguntado pelo regulamento antes de mandar qualquer Pix.' },
  ju: { monthly: 50, was: 'Juntou R$ 2.000 só depois dos 25, com medo de prender o dinheiro.', could: 'Teria começado a guardar no primeiro salário de jovem aprendiz, sabendo separar a reserva do que pode ficar parado.' },
  gabi: { monthly: 40, was: 'Misturou o dinheiro dela com o do trabalho e se apertou nos meses sem cliente.', could: 'Teria separado uma reserva para os meses fracos desde os primeiros trabalhos de foto.' },
  joana: { monthly: 40, was: 'Guardava dinheiro em casa e não entendia por que as peças importadas mudavam de preço.', could: 'Teria entendido o câmbio cedo e sabido que dinheiro parado em casa perde para a inflação.' },
  fran: { monthly: 50, was: 'Abriu a confecção sem separar o caixa da empresa do dinheiro dela.', could: 'Teria aprendido, ainda no brigadeiro do intervalo, a separar o que é do negócio e o que é dela.' },
  ana: { monthly: 60, was: 'Passou anos desconfiando de tudo e só conhecia a poupança.', could: 'Teria sabido ler uma oferta e perguntar quem responde por cada obrigação, sem medo e sem cair em conversa.' },
  fe: { monthly: 30, was: 'Gastava no inverno tudo o que juntava no verão.', could: 'Teria guardado parte do dinheiro da temporada num lugar de resgate fácil, sem ficar presa a prazo.' },
  dri: { monthly: 40, was: 'Entrou numa criptomoeda por indicação de um amigo sem saber guardar a frase de recuperação.', could: 'Teria guardado a frase em papel, em lugar seguro, e sabido que ninguém sério pede essa frase.' },
  marta: { monthly: 30, was: 'Anotava tudo no caderninho, mas nunca soube conferir um investimento digital.', could: 'Teria sabido que o registro público mostra a movimentação, mas não diz se o investimento é bom.' },
  iara: { monthly: 40, was: 'Só entendeu o câmbio depois de adulta, vendo o preço da soja.', could: 'Teria entendido aos 16 que o resultado em reais depende do preço e do câmbio, e que diversificar reduz o risco sem eliminar.' },
  bia: { monthly: 30, was: 'Colocou o dinheiro da loja num lugar sem saber quando poderia tirar.', could: 'Teria lido as regras de resgate antes de prender qualquer dinheiro.' },
  helena: { monthly: 60, was: 'Assinou fundos que o gerente indicou sem saber o que tinha.', could: 'Teria sabido pedir os documentos, entender o perfil dela e desconfiar de “10% por semana”.' },
};
export function savedSince16(monthly, ageNow) {
  const months = Math.max(0, (ageNow - 16) * 12);
  return { months, total: monthly * months };
}

// A vida delas aos 15-17 (para Curiosidades e para o mosaico teen). Tudo fictício.
export const TEEN_STORY = {
  patty: { bg: ['#2a3f6b', '#f2a0b5'], scene: 'Quarto, depois da escola', life: 'Estuda de manhã e cuida do irmão menor à tarde. Faz a lição na cama, com o celular emprestado da mãe.', money: 'R$ 100 de aniversário num cofrinho em forma de porquinho.', dream: 'Ser enfermeira e ajudar a mãe a pagar as contas.' },
  ju: { bg: ['#5b1f1a', '#ffb36b'], scene: 'Lanchonete, jovem aprendiz', life: 'Jovem aprendiz numa lanchonete depois da aula. Chega em casa às 19h e ainda faz a lição.', money: 'O salário cai na conta e vai embora no mesmo mês: lanche, passagem e roupa.', dream: 'Ter o próprio café um dia.' },
  gabi: { bg: ['#3a2350', '#ff9ad5'], scene: 'Festa de 15 anos de uma amiga', life: 'Fotografa as festas de 15 anos do bairro com uma câmera usada, comprada em 10 vezes.', money: 'Guarda o dinheiro das fotos numa caixa de sapato.', dream: 'Trabalhar com fotografia e viajar.' },
  joana: { bg: ['#1b3550', '#7fd0ff'], scene: 'Aula prática na escola técnica', life: 'Faz o curso técnico de mecânica junto com o ensino médio. É uma das duas meninas da turma.', money: 'Não tem renda. Às vezes a avó dá um dinheiro, que ela guarda em casa.', dream: 'Trabalhar numa fábrica de motos.' },
  fran: { bg: ['#4a2235', '#ffc46b'], scene: 'Intervalo da escola, vendendo brigadeiro', life: 'Vende brigadeiro no intervalo. Os colegas pagam no Pix e ela mistura tudo com a mesada.', money: 'Tudo na mesma conta: o dinheiro dos ingredientes e o dela.', dream: 'Ter uma confecção com o nome dela.' },
  ana: { bg: ['#25324d', '#b8c8ff'], scene: 'Biblioteca da escola', life: 'A mais estudiosa da turma. Passa o intervalo na biblioteca lendo tudo, até bula de remédio.', money: 'A mesada fica na poupança que o pai abriu.', dream: 'Passar num concurso público.' },
  fe: { bg: ['#14485a', '#ffd27a'], scene: 'Recepção da pousada da tia, nas férias', life: 'Nas férias de verão, trabalha na recepção da pousada da tia. No inverno, só escola.', money: 'Gasta no inverno o que ganhou no verão.', dream: 'Morar perto do mar e ter a própria pousada.' },
  dri: { bg: ['#30214a', '#d5b3ff'], scene: 'Quarto, desenhando no computador', life: 'Desenha no computador do quarto. A escola não tem rampa e a mãe a ajuda a subir a escada todo dia.', money: 'Pouco dinheiro de desenhos que vende pela internet, num app que ela não entende bem.', dream: 'Ser designer e morar sozinha.' },
  marta: { bg: ['#3d2f22', '#ffd6a0'], scene: 'Curso de culinária no contraturno', life: 'Faz curso de culinária no contraturno e ajuda a tia nos salgados para fora.', money: 'Anota no caderninho cada real que a tia paga.', dream: 'Comandar uma cozinha.' },
  iara: { bg: ['#1f3d24', '#c8f08a'], scene: 'Escola do campo, na horta', life: 'Estuda na escola do campo e ajuda na horta. Pega 1 hora de ônibus para chegar.', money: 'Não tem conta no banco. O que ganha na colheita fica com a mãe.', dream: 'Fazer faculdade de agronomia.' },
  bia: { bg: ['#173a2b', '#9fe3c8'], scene: 'Loja de plantas da família', life: 'Ajuda na loja de plantas da avó e posta as fotos no Instagram da loja.', money: 'Um pouco na poupança e o resto gasta na hora.', dream: 'Abrir a própria loja com a irmã.' },
  helena: { bg: ['#1f3a4a', '#d8f2ff'], scene: 'Feira de ciências', life: 'Estuda para o vestibular de medicina e apresenta um projeto na feira de ciências.', money: 'Nenhum dinheiro próprio. Segue um influencer que promete “10% por semana”.', dream: 'Ser médica.' },
};
