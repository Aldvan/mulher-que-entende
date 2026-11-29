// Versão Teens: as mesmas 12, aos 15-17 anos. Linguagem, exemplos e cenários do mundo delas.
// Tudo fictício. Nada aqui é recomendação nem promessa de rentabilidade.

export const TEEN_WOMEN = {
  patty: { age: 15, school: '1º ano do ensino médio, Recife', doubt: 'Ganhei R$ 100 de aniversário da minha avó. Dá pra ter um pedaço de alguma coisa lá fora com isso?' },
  ju: { age: 16, school: '2º ano do ensino médio, BH', doubt: 'Sou jovem aprendiz e ganho R$ 700. Se eu guardar, consigo tirar quando precisar?' },
  gabi: { age: 16, school: '2º ano do ensino médio, São Paulo', doubt: 'Faço foto de festa de 15 anos. Tem mês que entra, tem mês que não. Quanto posso deixar guardado?' },
  joana: { age: 17, school: '3º ano e curso técnico, Manaus', doubt: 'O fone que eu quero é importado. Se o dólar sobe, ele fica mais caro?' },
  fran: { age: 16, school: '2º ano do ensino médio, Fortaleza', doubt: 'Vendo brigadeiro no intervalo. Qual parte do dinheiro é pra comprar ingrediente e qual é minha?' },
  ana: { age: 17, school: '3º ano do ensino médio, Brasília', doubt: 'Quando aparece um app oferecendo “investimento”, quem garante o quê?' },
  fe: { age: 15, school: '1º ano do ensino médio, Florianópolis', doubt: 'Trabalho na pousada da minha tia nas férias. E se eu precisar do dinheiro antes?' },
  dri: { age: 16, school: '2º ano do ensino médio, Porto Alegre', doubt: 'Se eu perder o celular, perco tudo o que tenho no app?' },
  marta: { age: 17, school: '3º ano do ensino médio, Salvador', doubt: 'Como eu confiro que uma coisa digital é minha mesmo?' },
  iara: { age: 16, school: '2º ano do ensino médio, interior de Mato Grosso', doubt: 'Meu pai fala que o dólar mexe no preço da soja. Mexe no meu dinheiro também?' },
  bia: { age: 15, school: '1º ano do ensino médio, Curitiba', doubt: 'Se eu colocar meu dinheiro num lugar, quando posso tirar?' },
  helena: { age: 17, school: '3º ano, estudando para o vestibular, Goiânia', doubt: 'Um influencer vende “token que rende 10% por semana”. Isso existe?' },
};

export const TEEN_LOBBY = {
  h: 'E aí! Eu sou a Lina, e esse é o nosso QG secreto.',
  p1: 'Imagina as doze com 15, 16, 17 anos: mesada no Pix, bico de fim de semana, salário de jovem aprendiz, aquele tênis importado na lista de desejos. Todo mundo já ouviu falar em “investir lá fora”, “token”, “cripto”… mas ninguém explicou direito. Hoje a gente desvenda isso juntas, brincando.',
  p2: 'O combinado do QG: primeiro a gente treina com a minha massinha, depois aperta o botão vermelho e encara a pergunta. Nada aqui é para você sair investindo amanhã. É para você entender as palavras, sacar golpe de longe e saber o que perguntar. Os números são inventados.',
};

// Sobrescreve textos das rodadas (mesma ordem: cota, token, carteira, registro, risco)
export const TEEN_ROUNDS = [
  {
    title: 'Rodada 1 · Cota', askerLine: 'E eu, com o salário de jovem aprendiz, viro dona do quê?',
    say: 'Lembra da vaquinha da formatura? Cada um coloca uma parte e o dinheiro de todo mundo vira uma coisa só. Um <b>fundo de investimento</b> é isso, só que gigante e com regras escritas. Ele é dividido em partes iguais, e cada parte se chama <b>cota</b>. Toque na massinha e divida o fundo em 100 pedaços.',
    analogy: 'O fundo é a pizza inteira, comprada com o dinheiro da galera. A cota é a fatia. Se a pizza tem 100 fatias e você pagou 1, você é dona de 1% da pizza, nem mais, nem menos.',
    example: 'Exemplo inventado: o Fundo Horizonte tem 100 cotas e a Patty comprou 1. Se o fundo inteiro passa a valer 20% menos, a fatia dela também encolhe 20%. Se valer 5% mais, a fatia cresce 5%. A cota vai junto com o fundo, sempre.',
    limit: 'Onde a comparação para: você não pega a fatia e leva para casa. A cota é um <b>direito</b> escrito num documento chamado regulamento: ele diz o que o fundo compra, quanto custa e quando dá para pedir o dinheiro de volta.',
    wow: 'Com cota, dá para ter um pedacinho de coisas enormes (prédios, empresas, títulos de outros países) com pouco dinheiro. Ninguém precisa comprar o prédio inteiro: basta uma fatia.',
    question: { q: 'A Patty tem cotas de um fundo inventado. Um dia, o fundo inteiro cai 20%. O que acontece com a fatia dela?', options: ['Fica igual, porque ela já pagou', 'Cai 20% também, porque é uma fatia do mesmo fundo', 'Só a fatia dos outros cai'], correct: 1, why: 'Fatia de pizza menor = pizza menor. A cota é um pedaço do fundo e acompanha o fundo para cima e para baixo, na mesma proporção.' },
    retry: { q: 'Outro dia, o fundo subiu 5%. E a fatia da Patty?', options: ['Sobe 5% também', 'Fica parada', 'Sobe 50%'], correct: 0, why: 'Isso! A cota sobe e desce junto com o fundo.' },
  },
  {
    title: 'Rodada 2 · Token', askerLine: 'Token é tipo item de jogo? Uma skin que prova que é minha?',
    say: 'Agora vamos transformar a fatia em algo digital. <b>Tokenizar</b> é criar uma versão digital da cota, que dá para guardar no celular e passar para outra pessoa pela internet. Arraste o pedaço de massinha até o carimbo e veja a fatia virar token.',
    analogy: 'Sabe a skin que você compra no jogo? Ela mostra no seu perfil que aquele item é seu, e às vezes dá para trocar com outra pessoa. O token é parecido: um registro digital que mostra que aquela cota é sua.',
    example: 'Exemplo inventado: a Helena comprou 10 cotas e recebeu 10 tokens no app. Um contrato inteligente (um programa que cumpre regras sozinho) cuida da transferência quando ela vende. E o que ela tem direito de receber? Isso está nos documentos da oferta, não no desenho do token.',
    limit: 'Onde a comparação para: se o jogo sai do ar, a skin some junto. Com token é parecido: ele <b>não garante lucro</b>, não garante que alguém vai querer comprar de você e <b>não prova sozinho</b> que a coisa por trás existe. Quem prova são os documentos e quem guarda o ativo.',
    wow: 'O token é o “papel” da era digital. Mas papel bonito nunca garantiu nada: o que vale é o que está por trás e o que está escrito no contrato.',
    flips: [
      { front: 'Ter o token garante que vou lucrar?', back: 'Mito! O valor depende do que está por trás, não do token.', ok: false },
      { front: 'O token prova sozinho que o prédio (ou a empresa) existe?', back: 'Mito! Quem mostra isso são os documentos, o custodiante e as auditorias.', ok: false },
      { front: 'O token ajuda a registrar quem é dona de cada cota?', back: 'Verdade! É para isso que ele serve.', ok: true },
    ],
    question: { q: 'Simulação: a empresa que criou a cota fechou. O token continua no app da Helena. E agora?', options: ['Relaxa, o dinheiro está garantido', 'O token some na hora', 'O token continua lá, mas o que ela recebe depende dos documentos e do que existe por trás'], correct: 2, why: 'O token é só a representação, tipo a skin. O direito está nos documentos, e o valor depende do que existe por trás. Por isso a pergunta de ouro é: quem guarda o ativo e o que acontece se a empresa quebrar?' },
    retry: { q: 'Onde a Helena descobre o que o token dá direito a receber?', options: ['Nos documentos da oferta (regulamento ou contrato)', 'No desenho do token', 'Nos comentários do vídeo do influencer'], correct: 0, why: 'Isso! Quem diz o direito são os documentos. Influencer não é contrato.' },
  },
  {
    title: 'Rodada 3 · Carteira', askerLine: 'Posso deixar a frase de recuperação no bloco de notas do celular?',
    say: 'A <b>carteira digital</b> não guarda o dinheiro em si: ela guarda as <b>chaves</b> que deixam você mexer nos seus tokens. E tem uma chave mestra: a <b>frase de recuperação</b>, uma lista de palavras que devolve o acesso se você perder o celular. Ajude a Dri a escolher onde guardar a dela.',
    analogy: 'É como a senha da sua conta do jogo, só que sem o botão “esqueci a senha”. Quem tiver a frase entra na conta, de qualquer celular do mundo, e leva tudo.',
    example: 'Exemplo inventado: a Dri trocou de celular. Como tinha anotado a frase num papel, guardado em casa num lugar seguro, recuperou tudo em 5 minutos. Se a carteira fosse de uma empresa (custódia), ela recuperaria pelo processo oficial da empresa.',
    limit: 'Onde a comparação para: senha de jogo quase sempre tem recuperação por e-mail. Frase de recuperação perdida pode não ter volta. E carteira não protege o investimento de cair: ela guarda a chave, não o valor.',
    wow: 'Nenhuma empresa séria, nenhum suporte e nenhum “amigo” jamais vai pedir a sua frase. Se pediram, é golpe. Sempre.',
    question: { q: 'Chega uma DM: “manda sua frase de recuperação que eu libero um bônus de R$ 500”. O que a Dri faz?', options: ['Manda, é rapidinho', 'Não manda: quem tem a frase consegue levar tudo da carteira', 'Manda só metade das palavras'], correct: 1, why: 'A frase é a chave mestra. Bônus fácil + pedido de frase = golpe clássico. Bloqueia e denuncia.' },
    retry: { q: 'A carteira da Dri é guardada por uma empresa e ela perdeu o celular. O que fazer?', options: ['Seguir a recuperação oficial da empresa, pelo canal oficial', 'Aceitar a ajuda de um perfil desconhecido nos comentários', 'Desistir e esquecer'], correct: 0, why: 'Isso! Na custódia, a empresa guarda a chave. Recuperação só pelo canal oficial.' },
  },
  {
    title: 'Rodada 4 · Registro', askerLine: 'Se tá na blockchain, é confiável, né?',
    say: 'Toda vez que um token muda de dono, isso fica anotado num <b>registro</b>. Na <b>blockchain</b>, esse registro é como um caderno público, copiado em milhares de computadores (a rede). Cada movimentação vira uma linha que todo mundo pode conferir e ninguém consegue apagar. Encontre a linha da Marta no caderno.',
    analogy: 'É como o histórico do Pix: mostra que o dinheiro foi, para quem e quando. A diferença é que esse histórico é público e tem cópia em milhares de lugares, então ninguém consegue apagar ou mudar uma linha.',
    example: 'Exemplo inventado: a Marta abriu o registro e achou: “5 tokens → carteira da Marta, dia 12, 21h41”. Pronto, ela tem a prova de que a transferência aconteceu.',
    limit: 'Onde a comparação para: o histórico mostra <b>que</b> aconteceu, mas não diz se foi uma boa ideia. Ele não mostra se o investimento é bom, se o ativo existe ou se vai render.',
    wow: '“Tá na blockchain” quer dizer “tá anotado”, não “é seguro” nem “vai render”. Quem fala que blockchain garante lucro está te vendendo alguma coisa.',
    question: { q: 'Um perfil posta: “tá na blockchain, então é seguro e rende 10% por semana”. O que a Marta pensa?', options: ['O registro mostra movimentações, não se o investimento é bom', 'Estar na blockchain elimina o risco', 'A blockchain paga rendimento'], correct: 0, why: 'O registro é o caderno que anota quem tem o quê. Qualidade e risco vêm do que está por trás. Promessa de rendimento garantido é bandeira vermelha 🚩.' },
    retry: { q: 'O que a Marta consegue ver no registro?', options: ['Se vai valorizar', 'Que 5 tokens foram para a carteira dela, e quando', 'Se a empresa é honesta'], correct: 1, why: 'Isso! Data, carteira e quantidade. Só isso, e já é muito.' },
  },
  {
    title: 'Rodada 5 · Risco', askerLine: 'Se o dólar sobe, meu fone importado fica mais caro?',
    say: 'Hora de entender o <b>risco</b>, que é a chance de o resultado ser diferente do esperado. Quando você investe em algo lá fora, o seu saldo em reais depende de duas coisas ao mesmo tempo: o <b>preço do ativo</b> (em dólar) e o <b>câmbio</b> (quantos reais vale 1 dólar). Mexa nas duas barras e veja o saldo mudar.',
    analogy: 'Pensa no tênis importado da sua lista de desejos. Mesmo que a loja lá fora não mude o preço, se o dólar sobe, ele fica mais caro em reais. Investimento lá fora funciona igual, só que ao contrário: dólar subindo ajuda, dólar caindo atrapalha.',
    example: 'Simulação: R$ 100 numa cota em dólar. A cota sobe 10%, mas o dólar cai 10%. Resultado em reais: uns R$ 99, antes das taxas. Subiu e mesmo assim não ganhou! E tem mais: se o fundo só deixar tirar o dinheiro no fim do trimestre, você pode precisar dele antes e não conseguir.',
    limit: 'Onde a comparação para: além do preço e do câmbio, existe o risco de liquidez (não conseguir tirar quando precisa), de crédito (quem deve não pagar), legal (a regra mudar) e operacional (o sistema falhar).',
    wow: 'Dividir o dinheiro entre real e dólar (diversificar) não elimina o risco, mas faz com que um tombo não derrube tudo de uma vez. É o famoso “não colocar todos os ovos na mesma cesta”.',
    question: { q: 'Simulação: a cota fica igual em dólar, mas o dólar cai em reais. A blockchain impediria a perda em reais?', options: ['Sim, o registro protege', 'Não: o registro anota quem tem o quê, mas câmbio e preço continuam mexendo no valor', 'Só com celular novo'], correct: 1, why: 'Câmbio, preço e registro são três coisas diferentes. A tecnologia organiza quem é dona; ela não tira o risco.' },
    retry: { q: 'Simulação: a Fê precisa do dinheiro hoje, mas o fundo só deixa tirar no fim do trimestre. E aí?', options: ['Ela tira na hora', 'Ela pode ficar sem o dinheiro agora, mesmo a cota tendo valor', 'Alguém paga por ela'], correct: 1, why: 'Isso é risco de liquidez: ter valor não é ter dinheiro na mão quando precisa.' },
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
  iara: { bg: ['#1f3d24', '#c8f08a'], scene: 'Horta da escola', life: 'Estuda numa escola no interior e ajuda na horta da família. Pega 1 hora de ônibus para chegar.', money: 'Não tem conta no banco. O que ganha na colheita fica com a mãe.', dream: 'Fazer faculdade de agronomia.' },
  bia: { bg: ['#173a2b', '#9fe3c8'], scene: 'Loja de plantas da família', life: 'Ajuda na loja de plantas da avó e posta as fotos no Instagram da loja.', money: 'Um pouco na poupança e o resto gasta na hora.', dream: 'Abrir a própria loja com a irmã.' },
  helena: { bg: ['#1f3a4a', '#d8f2ff'], scene: 'Feira de ciências', life: 'Estuda para o vestibular de medicina e apresenta um projeto na feira de ciências.', money: 'Nenhum dinheiro próprio. Segue um influencer que promete “10% por semana”.', dream: 'Ser médica.' },
};
