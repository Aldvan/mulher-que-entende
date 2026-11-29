# Mulher que Entende · Sala Secreta 21h30

Experiência digital de até 15 minutos, para celular, criada para o Hacklab Glina 2026, desafio **Meu primeiro investimento internacional**.

Às 21h30, doze mulheres largam o que estão fazendo. Um bip no celular, uma sala secreta, um botão vermelho. A **Lina**, mascote da Glina, conduz o treino com a sua caixa de massinha, e a pessoa sai sabendo explicar o que é uma cota tokenizada, o que ela não garante e quais perguntas fazer antes de investir.

> Experiência educativa. Personagens, ofertas e números são fictícios. Não é recomendação de investimento nem promessa de rentabilidade.

## Público

Mulheres adultas que trabalham, têm alguma reserva e nunca investiram fora do país (enfermeira, barista, fotógrafa, montadora, médica...).

## Percurso

1. **Mosaico vivo:** 12 quadros em 3D ao mesmo tempo, com personagens realistas, cada mulher no seu lugar de trabalho (Helena agora é médica).
2. **21h30:** o relógio vira, o celular de todas apita (som + vibração no Android) e cada uma sai correndo do seu quadro. O encontro mudou de 20h para 21h30 porque às 20h ainda tem janta, banho e louça.
3. **Sala Secreta (3D):** a porta abre, as 12 entram e se sentam à mesa redonda.
4. **Lina se apresenta** e explica a regra: primeiro treino, depois pergunta.
5. **Aquecimento (teste antes):** 5 perguntas, uma por conceito, sem gabarito.
6. **5 rodadas.** Em cada uma: dúvida de uma personagem → **treino lúdico** → **botão vermelho (plim plim)** → pergunta do dia → se errar, uma segunda situação parecida (trilha que se adapta ao erro).

| Rodada | Personagem | Treino lúdico | Analogia | Limite da analogia |
|---|---|---|---|---|
| Cota | Patty | Dividir a massinha em 100 pedaços e pegar 1 | Massinha dividida em partes iguais | A cota é um direito no regulamento, não um objeto |
| Tokenização | Helena | Arrastar o pedaço até o carimbo digital + verdade ou mito | Ingresso digital com QR code | Token não garante lucro, liquidez nem existência do ativo |
| Carteira | Dri | Escolher onde guardar a frase de recuperação | Chaveiro | Frase perdida pode não ter cópia; carteira não evita quedas |
| Registro | Marta | Achar a transação dela no caderno público + mostra/não mostra | Caderno de fiado sem borracha | Mostra movimentações, não qualidade nem rendimento |
| Risco | Iara | Gangorra do câmbio + porta do resgate (3 cartões de cenário) | Régua que encolhe e estica | Há também liquidez, crédito, legal e operacional |

7. **Perfil de investidor:** 3 perguntas (horizonte, tolerância a queda, objetivo) → conservadora, moderada ou arrojada, com aviso de que não é recomendação.
8. **Simulador de diversificação:** tudo em real, tudo em dólar ou dividir, 4 cenários inventados de 10 anos. Mostra que dividir diminui a distância entre melhor e pior caso e que, no cenário "tudo vai mal", ainda há perda.
9. **Prova final (teste depois):** 5 perguntas equivalentes ao aquecimento.
10. **Recado com as próprias palavras** (teach-back) + autoavaliação em 3 itens.
11. **Resultado:** antes × depois por conceito, pontos para revisar, perguntas para fazer antes de investir e download da ficha anônima (JSON com código P01, tempo, respostas).

## Novidades

- **Palavras novas:** na primeira vez que um termo aparece nas rodadas (ativo, câmbio, dólar sobe, risco de liquidez, rede, contrato inteligente…), abre um cartão com explicação e exemplo. Os termos ficam sublinhados para rever, e o glossário (Aa) tem o dicionário rápido. Desligado nos testes antes/depois para não entregar o gabarito.
- **Curiosidades (acesso livre, fora dos 15 minutos):** a vida de cada uma das 12, com a cena 3D do lugar de trabalho em loop e legendas, a dificuldade do trabalho, onde ela guarda o dinheiro hoje e um “e se ela mudasse?” (simulação educativa).
- **Fichinha de casa:** no fim, a pessoa baixa em PDF ou Word o que aprendeu (antes × depois, frase por conceito, analogias e limites, perfil, recado, palavras novas, perguntas antes de investir e uma tarefinha de casa).
- **Ficha anônima para quem aplica o teste (PDF):** código P01, tempo, respostas antes/depois por conceito, dificuldade observada e ajuste feito.
- **Versão Teens (nível Difícil):** botão na tela inicial (`?teen=1`). As mesmas 12 aos 15-17 anos, com avatares de base jovem (Rocketbox Female_Child_01, recolorido em 12 variações de pele, cabelo e roupa casual), um QG secreto no lugar da sala profissional (neon, LED, pôsteres, pufes), cenários da idade nas Curiosidades e a Lina explicando com exemplos delas (vaquinha da formatura, skin de jogo, histórico do Pix, tênis importado) e um momento "Uau, sabia?" em cada rodada. Testes antes/depois equivalentes.
- **Curiosidades em duas fases:** cada uma tem a aba “Aos 15 anos” (história contada a partir da adolescência) e “Hoje”, cada uma com seu cenário 3D.
- **E se ela tivesse aprendido aos 15?** Em Curiosidades, cada uma mostra como foi, como poderia ter sido e só a conta do guardar (sem rendimento, sem promessa de resultado).
- **Parada aos 15 minutos** com “Quero continuar” ou “Terminar e ver resultado”.

## Como rodar

Não precisa instalar nada. Sirva a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Publicação: GitHub Pages (Settings → Pages → branch `main`, pasta `/`).

## Tecnologias

- HTML, CSS e JavaScript puro (módulos ES), sem build.
- [Three.js](https://threejs.org) r170 (licença MIT, em `vendor/`) para as cenas 3D, com bloom (UnrealBloomPass).
- Personagens 3D realistas da biblioteca [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (licença MIT), com animações de captura de movimento da mesma biblioteca (andar, correr, celular, sentar à mesa). Convertidas de FBX para glTF com FBX2glTF e otimizadas com glTF-Transform (meshopt e reamostragem), texturas em WebP.
- Sons sintetizados com Web Audio (sem arquivos de áudio).
- Lina: imagens do kit oficial do Hacklab Glina 2026, convertidas para WebP.

## Acessibilidade

- Funciona sem som: todas as falas têm legenda.
- Acerto e erro mostrados com ícone e texto (✓ / ✗), não só por cor.
- Botões grandes para toque, foco visível, `prefers-reduced-motion` respeitado.
- O botão vermelho pode ser tocado na cena 3D ou por um botão comum.

## Testes com pessoas

Ver `TESTES.md` (ficha por participante: código, tempo, antes/depois, dificuldade observada, ajuste feito). _A preencher após as sessões com pelo menos 3 pessoas._

## Limitações

- A cadeira de rodas da Dri é modelada por código (a biblioteca não tem uma); a passagem de andar para sentar é uma transição suave, não uma animação própria de sentar.
- O primeiro carregamento baixa cerca de 7 MB (personagens e animações).
- Em celulares mais antigos o 3D pode ficar mais lento; se o WebGL não estiver disponível, a experiência segue sem as cenas 3D.
- A vibração do bip não funciona no iPhone (limitação do navegador).

## Fontes

- CVM · Portal do Investidor, "Risco e a relação risco x retorno" e "Evitando problemas".
- Enunciado e guia do desafio, Hacklab Glina 2026.

## Uso de IA

O código e os textos foram produzidos com apoio do Claude (Anthropic), com revisão e direção criativa do time.

## Licença

Código: MIT. Imagens da Lina: kit do Hacklab Glina 2026, uso conforme o regulamento. Three.js: MIT. jsPDF (vendor/jspdf.umd.min.js): MIT. Personagens e animações Microsoft Rocketbox: MIT (Copyright (c) Microsoft Corporation), em `assets/`.
