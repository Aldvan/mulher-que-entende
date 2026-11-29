// Roteiro da experiência: mosaico vivo → bip 21h30 → entrada na sala → Lina → aquecimento →
// 5 rodadas (dúvida → treino lúdico → botão vermelho → pergunta do dia) → perfil e diversificação → teste final → recado → resultado.
import { TEEN_WOMEN, TEEN_ROUNDS, TEEN_PRE, TEEN_POST, TEEN_PROFILE_QS, TEEN_LOBBY, TEEN_STORY } from './teen.js?v=13';
import { initCurio, openCurio } from './curio.js?v=13';
import { WOMEN, PRE_TEST, POST_TEST, ROUNDS, CONCEPT_LABEL, PROFILE_QS, PROFILES, SIM, GLOSSARY, ASK_BEFORE, WORDS } from './content.js?v=13';
import * as sfx from './audio.js?v=13';

const $ = s => document.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const brl = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
// ---------- versão teen (?teen=1): as mesmas 12 aos 15-17 anos ----------
const TEEN = new URLSearchParams(location.search).get('teen') === '1';
WOMEN.forEach(w => { w.adultJob = w.job; });
if (TEEN) {
  WOMEN.forEach(w => { const t = TEEN_WOMEN[w.id]; w.job = `${t.age} anos, estudante`; w.doubt = t.doubt; w.place = t.school; });
  ROUNDS.forEach((R, i) => Object.assign(R, TEEN_ROUNDS[i]));
  PRE_TEST.splice(0, 5, ...TEEN_PRE); POST_TEST.splice(0, 5, ...TEEN_POST); PROFILE_QS.splice(0, 3, ...TEEN_PROFILE_QS);
  document.documentElement.classList.add('teen');
}
const TEEN_MODEL = Object.fromEntries(WOMEN.map(w => [w.id, w.id + 'teen'])); // base jovem com pele, cabelo e roupa de cada uma
const ADULT_CAST = WOMEN.map(w => ({ ...w, job: w.adultJob }));
const TEEN_CAST = WOMEN.map(w => ({ ...w, teen: true, model: TEEN_MODEL[w.id], bg: TEEN_STORY[w.id].bg }));
const W = Object.fromEntries(WOMEN.map(w => [w.id, w]));

let world = null;
const data = { startedAt: new Date().toISOString(), t0: Date.now(), pre: [], post: [], words: [], rounds: {}, profile: null, sim: null, teach: '', selfCheck: [], code: '' };

// ---------- utilidades de interface ----------
const sheetEl = $('#sheet'), bodyEl = $('#sheetBody'), linaEl = $('#linaImg');
const STAGES = ['Abertura', 'Aquecimento', 'Rodada 1 · Cota', 'Rodada 2 · Tokenização', 'Rodada 3 · Carteira', 'Rodada 4 · Registro', 'Rodada 5 · Risco', 'Perfil e diversificação', 'Prova final e recado'];
const STAGE_MIN = [2, 1, 1.5, 1.5, 1.5, 1.5, 1.5, 2, 2];
let stageN = 0;
const stage = n => { stageN = n; };
function sheet(html, { lina = 'explicando', tall = false } = {}) {
  sheetEl.hidden = false;
  sheetEl.classList.toggle('tall', tall);
  sheetEl.style.animation = 'none'; void sheetEl.offsetWidth; sheetEl.style.animation = '';
  linaEl.src = `img/lina-${lina}.webp`;
  linaEl.alt = 'Lina';
  linaEl.classList.remove('pop'); void linaEl.offsetWidth; linaEl.classList.add('pop');
  bodyEl.innerHTML = (stageN ? `<p class="stage">Etapa <b>${stageN} de 9</b> · ${STAGES[stageN - 1]} · cerca de ${String(STAGE_MIN[stageN - 1]).replace('.', ',')} min</p>` : '') + html;
  bodyEl.parentElement.scrollTop = 0;
  const h = bodyEl.querySelector('h3, h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  markWords(bodyEl);
  return bodyEl;
}
// ---------- palavras novas: cartão na primeira vez ----------
let wordsMode = 'tap'; // 'off' (testes), 'tap' (sublinha, abre ao tocar), 'auto' (abre sozinho na 1ª vez)
const seenWords = new Set(), wordQueue = [];
const WRX = WORDS.map(w => ({ w, rx: new RegExp(`(?<!\\p{L})(?:${w.re})(?!\\p{L})`, 'iu') }));
const WBY = Object.fromEntries(WORDS.map(w => [w.id, w]));
function markWords(root) {
  if (!root || wordsMode === 'off') return;
  const used = new Set();
  const skip = n => { for (let e = n.parentElement; e && e !== root.parentElement; e = e.parentElement) if (/^(BUTTON|A|TEXTAREA|INPUT|LABEL|SVG)$/.test(e.tagName) || e.classList.contains('term') || e.classList.contains('stage') || e.classList.contains('noterm')) return true; return false; };
  for (const { w, rx } of WRX) {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      if (skip(n)) continue;
      const m = rx.exec(n.nodeValue); if (!m) continue;
      const after = n.splitText(m.index); after.splitText(m[0].length);
      const sp = document.createElement('span'); sp.className = 'term'; sp.dataset.w = w.id; sp.tabIndex = 0; sp.setAttribute('role', 'button');
      sp.setAttribute('aria-label', `${m[0]}: ver o que significa`); sp.textContent = m[0];
      after.replaceWith(sp); used.add(w.id); break;
    }
  }
  if (wordsMode === 'auto') for (const id of [...root.querySelectorAll('.term')].map(e => e.dataset.w)) if (!seenWords.has(id)) { seenWords.add(id); wordQueue.push(id); }
  showNextWord();
}
function showNextWord() {
  const card = $('#wordCard');
  if (!card.hidden || !wordQueue.length) return;
  openWord(wordQueue.shift(), true);
}
function openWord(id, isNew) {
  const w = WBY[id]; if (!w) return;
  const card = $('#wordCard');
  card.innerHTML = `<p class="wc-k">${isNew ? '📖 Palavra nova' : '📖 Lembrete'}${wordQueue.length ? ` · mais ${wordQueue.length}` : ''}</p><h3>${w.term}</h3><p>${w.def}</p><p class="wc-ex"><b>Exemplo:</b> ${w.ex}</p><div class="row end"><button class="cta small" id="wcOk">Entendi ✓</button></div>`;
  card.hidden = false; sfx.pop();
  if (!data.words.includes(w.id)) data.words.push(w.id);
  const ok = $('#wcOk'); ok.focus({ preventScroll: true });
  ok.addEventListener('click', () => { card.hidden = true; setTimeout(showNextWord, 180); }, { once: true });
}
document.addEventListener('click', e => { const t = e.target.closest('.term'); if (t) openWord(t.dataset.w, false); });
document.addEventListener('keydown', e => { const t = e.target.closest && e.target.closest('.term'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openWord(t.dataset.w, false); } });
const hideSheet = () => { sheetEl.hidden = true; };
const lina = pose => { linaEl.src = `img/lina-${pose}.webp`; linaEl.classList.remove('pop'); void linaEl.offsetWidth; linaEl.classList.add('pop'); };
function caption(t) { $('#caption').textContent = t || ''; }
function waitClick(sel) { return new Promise(r => bodyEl.querySelector(sel).addEventListener('click', r, { once: true })); }
function confetti(n = 60) {
  const colors = ['#4fc39a', '#d98aa0', '#ffd27a', '#e0773a', '#9fe3c8'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = colors[i % colors.length];
    c.style.animationDuration = 1.6 + Math.random() * 1.8 + 's'; c.style.animationDelay = Math.random() * 0.4 + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 4000);
  }
}
function flash() { const f = document.createElement('div'); f.className = 'flash'; document.body.appendChild(f); setTimeout(() => f.remove(), 1000); }
function setDots(active, done = []) {
  const labels = ['Cota', 'Token', 'Carteira', 'Registro', 'Risco', 'Perfil'];
  $('#dots').innerHTML = labels.map((l, i) => `<li class="${done.includes(i) ? 'done' : ''} ${i === active ? 'on' : ''}">${l}</li>`).join('');
}

// ---------- cronômetro, pausar, terminar ----------
let timeUp = false, paused = false, ended = false, pausedMs = 0, pauseStart = 0;
const elapsed = () => Date.now() - data.t0 - pausedMs - (paused ? Date.now() - pauseStart : 0);
setInterval(() => {
  if (!data.started) return;
  const s = Math.floor(elapsed() / 1000), mm = String(Math.floor(s / 60)).padStart(2, '0'), ss = String(s % 60).padStart(2, '0');
  const t = $('#timer'); t.innerHTML = `⏱ ${mm}:${ss} <small>/ 15:00</small>`; t.classList.toggle('over', s > 900);
  if (s >= 900 && !timeUp && !ended && !paused) { timeUp = true; data.timeUpAt = 15; openDlg('time'); }
}, 500);
function openDlg(kind) {
  if (!paused) { paused = true; pauseStart = Date.now(); world && world.pause(); }
  const T = {
    pause: ['Pausado', 'O tempo parou. Quando quiser, é só continuar.', '▶ Continuar'],
    end: ['Quer terminar?', 'Você pode ver o resultado do que já fez, voltar ao início ou continuar de onde parou.', '▶ Continuar'],
    time: ['Deu 15 minutos ⏱', 'A atividade parou aqui. Você pode ver o resultado do que já fez ou seguir o treino até o fim.', '▶ Quero continuar'],
  }[kind];
  $('#pauseTitle').textContent = T[0]; $('#pauseText').textContent = T[1]; $('#dlgGo').textContent = T[2];
  $('#pauseDlg').showModal();
}
function resume() { if (paused) { pausedMs += Date.now() - pauseStart; paused = false; world && world.resume(); } $('#pauseDlg').close(); }
$('#btnPause').addEventListener('click', () => openDlg('pause'));
$('#btnEnd').addEventListener('click', () => openDlg('end'));
$('#dlgGo').addEventListener('click', () => { if (timeUp && $('#dlgGo').textContent.includes('Quero')) data.continuedAfter15 = true; resume(); });
$('#pauseDlg').addEventListener('cancel', e => { e.preventDefault(); resume(); });
$('#dlgResult').addEventListener('click', () => { resume(); ended = true; skipping = true; $('#mosaic').hidden = true; $('#clock').hidden = true; $('#notif').hidden = true; $('#btnSkip').hidden = true; caption(''); document.body.classList.remove('cinema'); if (world) { world.endMontage(); world.finishEntrance(); world.showAll(); world.lowerButton(); } result(); });
$('#dlgExit').addEventListener('click', () => location.reload());
$('#btnFont').addEventListener('click', e => {
  const h = document.documentElement, lv = h.classList.contains('f2') ? 0 : h.classList.contains('f1') ? 2 : 1;
  h.classList.remove('f1', 'f2'); if (lv) h.classList.add('f' + lv);
  e.currentTarget.setAttribute('aria-label', lv === 2 ? 'Voltar o texto ao normal' : 'Aumentar o texto');
});

// ---------- pular cenas ----------
let skipping = false;
const SKIP = Symbol('skip');
async function cut(ms) { let left = ms; while (left > 0) { if (skipping) throw SKIP; await sleep(50); if (!paused) left -= 50; } }

// ---------- abertura ----------
// carrega as personagens realistas enquanto a pessoa lê a abertura
let loadPct = 0;
const assetsPromise = import( './avatars.js?v=13')
  .then(m => m.loadAll([...WOMEN.map(w => w.id), ...WOMEN.map(w => w.id + 'teen')], ['walk', 'run', 'idle', 'phone', 'sit', 'cheer'], p => { loadPct = p; const l = $('#loadInfo'); if (l) l.textContent = `${TEEN ? 'Montando o QG secreto' : 'Preparando a sala secreta'}… ${Math.round(p * 100)}%`; }))
  .catch(e => { console.warn('Personagens não carregaram', e); return null; });

let worldTried = false;
let worldP = null;
function ensureWorld(show = true) {
  if (show && !world) { const info = $('#loadInfo'); info.hidden = false; }
  worldP ||= (async () => {
    const assets = await assetsPromise;
    if (!assets) { caption('Não deu para baixar as personagens realistas. Confira a internet e toque em ⏹ Terminar → Sair para tentar de novo.'); setTimeout(() => caption(''), 6000); }
    try {
      const mod = await import('./world.js?v=13');
      world = mod.createWorld($('#world'), TEEN ? TEEN_CAST : WOMEN, assets, { montage: [...ADULT_CAST, ...TEEN_CAST], teen: TEEN });
      if (world) { world.warmup(); if (!data.started && !document.body.classList.contains('curio-open')) setTimeout(() => !data.started && !document.body.classList.contains('curio-open') && world.pause(), 400); }
    } catch (e) { console.warn('3D indisponível', e); world = null; }
    return world;
  })();
  return worldP.then(w => { $('#loadInfo').hidden = true; return w; });
}
// prepara a cena 3D enquanto a pessoa está na tela inicial: o Iniciar abre na hora
assetsPromise.then(() => ensureWorld(false));
// Título e botão da versão teen
if (TEEN) {
  $('#sTitle .kicker').textContent = 'Versão Teens · Hacklab Glina 2026';
  $('#sTitle .sub').innerHTML = 'Volta no tempo: as doze com <b>15, 16, 17 anos</b>.<br>E se alguém tivesse explicado isso para elas nessa idade?';
  $('#btnTeen').textContent = '👩 Versão adulta';
}
$('#btnTeen').addEventListener('click', () => { location.search = TEEN ? '' : '?teen=1'; });
// Curiosidades: acesso livre, fora do percurso
initCurio({ getWorld: () => world, onClose: () => { if (!world) return; world.endMontage(); if (!data.started) world.pause(); else world.resume(); } });
$('#btnCurio').addEventListener('click', async () => { $('#btnCurio').disabled = true; await ensureWorld(); $('#btnCurio').disabled = false; openCurio(); });
$('#btnStart').addEventListener('click', async () => {
  sfx.unlockAudio();
  $('#sTitle').hidden = true;
  data.started = true; data.t0 = Date.now(); $('#topbar').hidden = false; setDots(-1); stage(1);
  // atalho para quem aplica o teste ou apresenta: ?rodada=1..5 ou ?rodada=perfil
  const jump = new URLSearchParams(location.search).get('rodada');
  if (!jump) { cinematic(); return; } // abre na hora; a cena 3D entra assim que estiver pronta
  await ensureWorld();
  if (world) { world.endMontage(); world.resume(); }
  if (jump) {
    world && (world.endMontage(), world.showAll(), world.setShot('main', 0.01));
    $('#topbar').hidden = false;
    if (jump === 'perfil') profile(); else round(Math.max(0, Math.min(4, +jump - 1)));
    return;
  }
  cinematic();
});
$('#btnSound').addEventListener('click', e => {
  const on = !sfx.soundOn(); sfx.setSound(on);
  e.currentTarget.textContent = on ? '🔊' : '🔇'; e.currentTarget.setAttribute('aria-pressed', on); e.currentTarget.setAttribute('aria-label', on ? 'Desligar som' : 'Ligar som');
});
$('#btnGloss').addEventListener('click', () => {
  $('#glossList').innerHTML = `<h3>Dicionário rápido</h3>` + WORDS.map(w => `<div class="g-item"><b>${w.term}</b><br>${w.def}<br><span class="small">Exemplo: ${w.ex}</span></div>`).join('') + `<h3>Os 5 conceitos do desafio</h3>` + GLOSSARY.map(g => `<div class="g-item"><b>${g.term}</b><br>${g.def}<br>Analogia: ${g.analogy}<br><em>Limite: ${g.limit}</em><br><span class="small">Fonte: ${g.source}</span></div>`).join('');
  $('#gloss').showModal();
});
$('#btnSkip').addEventListener('click', () => { skipping = true; });

async function cinematic() {
  document.body.classList.add('cinema');
  $('#btnSkip').hidden = false;
  const mosaic = $('#mosaic');
  mosaic.innerHTML = WOMEN.map((w, i) => `<div class="cell" style="animation-delay:${i * 25}ms;${world ? '' : `background:url(img/women/${w.id}${TEEN ? '-teen' : ''}.webp) center/cover, linear-gradient(160deg,${w.bg[1]},${w.bg[0]})`}"><span class="bipb">BIP</span><div class="lab"><b>${w.name}</b>${w.job}<span class="pl"><br>${w.place}</span></div></div>`).join('');
  mosaic.hidden = false;
  const cells = [...mosaic.children];
  const live = () => { world.endMontage(); world.resume(); world.startMontage(cells, TEEN ? 12 : 0); cells.forEach(c => { c.style.background = ''; }); };
  if (world) live(); else ensureWorld(false).then(w => { if (w && !mosaic.hidden) live(); });
  try {
    caption(TEEN ? 'Volta no tempo: as doze aos 15, 16, 17 anos. 21h30, depois da lição de casa…' : '21h30. Depois da janta e da louça, as doze param tudo.');
    const clock = $('#clock'); clock.hidden = false;
    clock.textContent = '21:29'; sfx.tick(); await cut(700);
    clock.textContent = '21:30'; clock.classList.add('hit');
    sfx.bip(); $('#notif').hidden = false;
    world && world.montageBip();
    caption(TEEN ? 'Bip! Partiu QG secreto.' : 'Bip! Hora da sala secreta.');
    cells.forEach((c, i) => setTimeout(() => c.classList.add('bip'), (i % 4) * 60 + Math.floor(i / 4) * 40));
    await cut(1100); clock.hidden = true;
    caption(TEEN ? 'Todas largam o celular… e correm!' : 'Todas correm…');
    world && world.montageLeave(); sfx.whoosh();
    await cut(1100);
    $('#notif').hidden = true;
    if (!world) { caption(TEEN ? 'Abrindo o QG…' : 'Abrindo a sala secreta…'); await ensureWorld(false); }
    mosaic.hidden = true;
    if (world) {
      world.endMontage(); world.resume();
      caption(TEEN ? '…para o QG secreto. Missão: entender o primeiro investimento internacional antes de todo mundo.' : '…para a sala secreta. Missão de hoje: o primeiro investimento internacional.');
      const done = new Promise(r => world.playEntrance(r));
      await Promise.race([done, (async () => { while (!skipping) await sleep(80); throw SKIP; })()]);
    }
  } catch (e) { if (e !== SKIP) throw e; if (world) { world.endMontage(); world.finishEntrance(); world.showAll(); } }
  skipping = false;
  $('#mosaic').hidden = true; $('#clock').hidden = true; $('#notif').hidden = true; $('#btnSkip').hidden = true;
  caption('');
  document.body.classList.remove('cinema');
  if (ended) return;
  lobby();
}

// ---------- Lina se apresenta ----------
async function lobby() {
  $('#topbar').hidden = false; setDots(-1);
  world && world.setShot('main', 1.5);
  world && world.setScreen(TEEN ? 'BORA, GALERA' : 'BEM-VINDAS', TEEN ? 'QG secreto · 21:30' : 'sala secreta · 21:30');
  sfx.startDrone();
  if (world) { // chamada: a luz passa por cada uma das 12
    for (const w of WOMEN) { if (ended) break; world.highlight(w.id); caption(`${w.name} · ${w.job}`); await sleep(260); }
    world.highlight(null); caption('As 12 estão aqui.'); await sleep(500); caption('');
  }
  if (TEEN) {
    sheet(`<h2>QG secreto · Versão Teens</h2><h3>${TEEN_LOBBY.h}</h3>
    <div class="box mission"><b class="lbl">Missão de hoje</b>Aprender, antes de todo mundo, o que é um <b>investimento internacional</b>. Na mesa estão ${WOMEN.map(w => w.name).join(', ')}, cada uma com uma dúvida da sua idade.</div>
    <p class="say">${TEEN_LOBBY.p1}</p><p class="say">${TEEN_LOBBY.p2}</p>
    <div class="box"><b class="lbl">O rolê de hoje · uns 15 minutos</b><ol class="steps"><li>Aquecimento: 5 perguntas, não vale nota</li><li>5 rodadas: dúvida → <b>treino brincando</b> → <b>botão vermelho</b> → pergunta do dia</li><li>Seu perfil e o simulador</li><li>Prova final e o seu recado</li><li>Resultado: antes × depois</li></ol></div>
    <div class="box ex"><b class="lbl">Seus botões</b><b>⏸</b> pausa, <b>⏹</b> termina, <b>Aa</b> abre o dicionário, <b>A+</b> aumenta a letra, <b>🔊</b> som.</div>
    <div class="row end"><button class="cta" id="go">Bora!</button></div>`, { lina: 'ola', tall: true });
    data.version = 'teen';
    await waitClick('#go'); preTest(); return;
  }
  sheet(`<h2>Sala Secreta</h2><h3>Oi! Eu sou a Lina.</h3>
    <div class="box mission"><b class="lbl">Missão de hoje</b>Treinar, juntas, para o <b>primeiro investimento internacional</b>. As 12 estão na mesa e cada uma traz uma dúvida de verdade: ${WOMEN.map(w => w.name).join(', ')}.</div>
    <p class="say">Ando sempre com minha caixa de massinha. Nela mora a <b>Glina</b>, minha amiga imaginária. Hoje a massinha vai me ajudar a explicar palavras que parecem coisa de milionário ou de golpe: <b>cota, token, carteira, registro e risco</b>.</p>
    <p class="say">São coisas que aparecem quando alguém fala em investir <b>lá fora</b> (o tal do “offshore”). Ninguém aqui vai te vender nada.</p>
    <div class="box"><b class="lbl">O caminho de hoje · cerca de 15 minutos</b>
      <ol class="steps"><li>Aquecimento: 5 perguntas, sem valer ponto <small>(1 min)</small></li>
      <li>5 rodadas. Em cada uma: a dúvida de uma das meninas → <b>treino brincando</b> → <b>botão vermelho</b> (plim plim) → pergunta do dia <small>(1,5 min cada)</small></li>
      <li>Seu perfil e o simulador de diversificação <small>(2 min)</small></li>
      <li>Prova final e o seu recado, com suas palavras <small>(2 min)</small></li>
      <li>Resultado: antes × depois</li></ol></div>
    <div class="box ex"><b class="lbl">Seus botões</b>Lá em cima: <b>⏱</b> mostra o tempo, <b>⏸ Pausar</b> para tudo, <b>⏹ Terminar</b> encerra e mostra o resultado, <b>Aa</b> abre o glossário, <b>A+</b> aumenta a letra e <b>🔊</b> liga ou desliga o som.</div>
    <div class="row end"><button class="cta" id="go">Bora começar!</button></div>`, { lina: 'ola', tall: true });
  await waitClick('#go');
  preTest();
}

// ---------- testes (antes/depois) ----------
async function runTest(items, store, { title, intro, pose }) {
  const prevMode = wordsMode; wordsMode = 'off';
  try {
  sheet(`<h2>${title}</h2><h3>${intro.h}</h3><p class="say">${intro.p}</p><div class="row end"><button class="cta" id="go">Começar</button></div>`, { lina: pose });
  await waitClick('#go');
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    sheet(`<h2>${title} · ${i + 1} de ${items.length}</h2><div class="progress"><i style="width:${(i / items.length) * 100}%"></i></div>
      <h3>${it.q}</h3><p class="small">👉 Toque na resposta que você acha certa.</p><div class="opts">${it.options.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}<button class="opt idk" data-k="-1">Ainda não sei</button></div>`, { lina: 'pensando' });
    const k = await new Promise(r => bodyEl.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => { b.classList.add('sel'); sfx.pop(); setTimeout(() => r(+b.dataset.k), 250); })));
    store.push({ concept: it.concept, answer: k, correct: k === it.correct });
  }
  } finally { wordsMode = prevMode; }
}
async function preTest() {
  stage(2);
  await runTest(PRE_TEST, data.pre, { title: 'Aquecimento', pose: 'prancheta',
    intro: TEEN ? { h: 'Aquecimento: o que você já sabe?', p: '5 perguntas rapidinhas. Não vale nota e eu não conto as respostas agora: no fim a gente compara. Não sabe? Toca em <b>Ainda não sei</b>, de boa.' } : { h: 'Antes de treinar: de onde você parte?', p: 'São 5 perguntas rápidas. Não vale ponto e eu não vou mostrar as respostas agora, porque no final a gente compara. Se não souber, toque em <b>Ainda não sei</b>, sem medo.' } });
  sheet(`<h3>${TEEN ? 'Fechou!' : 'Prontinho!'}</h3><p class="say">${TEEN ? 'Agora vem a parte boa: as rodadas.' : 'Agora sim. Vamos para a primeira rodada.'}</p><div class="row end"><button class="cta" id="go">Começar a rodada 1</button></div>`, { lina: 'comemorando' });
  await waitClick('#go');
  round(0);
}

// ---------- rodadas ----------
async function round(i) {
  const R = ROUNDS[i], who = W[R.who];
  wordsMode = 'auto';
  stage(3 + i);
  setDots(i, [...Array(i).keys()]);
  world && world.setScreen(CONCEPT_LABEL[R.concept].toUpperCase(), `rodada ${i + 1} de 5`);
  world && world.focusOn(R.who);
  // A) dúvida
  const ask = R.asker ? W[R.asker] : null;
  if (ask && world) setTimeout(() => !ended && world.focusOn(ask.id, 1.4), 2800);
  sheet(`<p class="mission">Primeiro investimento internacional · passo ${i + 1} de 5</p><h2>${R.title}</h2><div class="who"><span><b>${who.name}, ${who.job.toLowerCase()}:</b> “${who.doubt}”</span></div>
    ${ask ? `<div class="who two"><span><b>${ask.name}, ${ask.job.toLowerCase()}:</b> “${R.askerLine}”</span></div>` : ''}
    <p class="say">${TEEN ? `Pergunta${ask ? 's' : ''} boa${ask ? 's' : ''}, ${who.name}${ask ? ` e ${ask.name}` : ''}! Primeiro a gente treina brincando, depois vem a pergunta.` : `Boa pergunta${ask ? 's' : ''}, ${who.name}${ask ? ` e ${ask.name}` : ''}. Antes de responder, treino!`}</p>
    <div class="row end"><button class="cta" id="go">${TEEN ? 'Bora treinar' : 'Começar o treino'}</button></div>`, { lina: 'pensando' });
  await waitClick('#go');
  // B) treino lúdico
  world && world.setShot('main', 1.6);
  sheet(`<h2>${R.title} · treino</h2><p class="say">${R.say}</p><div class="game" id="game"></div><div id="after"></div>`, { lina: 'explicando', tall: true });
  await GAMES[R.game]($('#game'), R);
  sfx.good(); lina('comemorando');
  const after = $('#after');
  after.innerHTML = `<div class="box"><b class="lbl">Analogia</b>${R.analogy}</div><div class="box ex"><b class="lbl">Exemplo</b>${R.example}</div><div class="box limit"><b class="lbl">Onde a analogia para</b>${R.limit}</div>${R.wow ? `<div class="box wow"><b class="lbl">🤯 Uau, sabia?</b>${R.wow}</div>` : ''}
    <div class="row end"><button class="cta" id="ready">${TEEN ? 'Tô pronta, manda a pergunta' : 'Estou pronta para a pergunta'}</button></div>`;
  markWords(after);
  after.scrollIntoView({ behavior: 'smooth', block: 'start' });
  await new Promise(r => $('#ready').addEventListener('click', r, { once: true }));
  // C) botão vermelho
  await redButton();
  // D) pergunta do dia (+ segunda chance adaptada)
  const first = await askQuestion(R.question, `${R.title} · pergunta do dia`, who);
  let second = null;
  if (!first) second = await askQuestion(R.retry, `${R.title} · outra situação`, R.retryWho ? W[R.retryWho] : who, true);
  data.rounds[R.concept] = { firstTry: first, retry: second };
  world && world.lowerButton(); world && world.highlight(null);
  if (i < ROUNDS.length - 1) round(i + 1); else profile();
}

async function redButton() {
  sheet(`<h3>O botão vermelho apareceu.</h3><p class="say">👉 Toque no botão vermelho da mesa, ou no botão aqui embaixo, para ver a pergunta do dia.</p><div class="row end"><button class="cta" id="press" style="background:linear-gradient(135deg,#ff6b6b,#c0101a);color:#fff">🔴 Apertar o botão</button></div>`, { lina: 'alerta' });
  if (!world) { await waitClick('#press'); sfx.plimPlim(); flash(); return; }
  world.setShot('button', 1.4);
  await new Promise(r => {
    world.raiseButton(r);
    $('#press').addEventListener('click', function tryPress() { if (!world.pressButton()) setTimeout(tryPress, 200); }, { once: true });
  });
  sfx.plimPlim(); flash(); caption('Plim plim! Pergunta do dia.');
  world.setScreen('PERGUNTA DO DIA', 'plim plim!');
  await sleep(700); caption('');
  world.setShot('main', 1.4);
}

async function askQuestion(Q, title, who, isRetry = false) {
  world && who && world.highlight(who.id);
  sheet(`<h2>${title}</h2><h3>${Q.q}</h3><p class="small">👉 Toque na resposta que você acha certa.</p><div class="opts">${Q.options.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}</div><div id="fb"></div>`, { lina: 'pensando' });
  const k = await new Promise(r => bodyEl.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => r(+b.dataset.k), { once: true })));
  const ok = k === Q.correct;
  bodyEl.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (j === Q.correct) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
  const next = ok || isRetry ? (TEEN ? 'Partiu' : 'Continuar') : (TEEN ? 'Tentar outra situação' : 'Tentar outra situação');
  $('#fb').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><strong>${ok ? (TEEN ? 'Mandou bem! 🎉' : 'Acertou! 🎉') : (TEEN ? 'Quase! Errar no treino faz parte.' : 'Ainda não. E tudo bem: é treino.')}</strong>${Q.why}</div><div class="row end"><button class="cta" id="next">${next}</button></div>`;
  if (ok) { sfx.good(); lina('comemorando'); confetti(50); world && world.celebrate(who.id); }
  else { sfx.soft(); lina('alerta'); }
  $('#fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  await new Promise(r => $('#next').addEventListener('click', r, { once: true }));
  return ok;
}

// ---------- mini-jogos (treino lúdico) ----------
const GAMES = {
  // 1. Massinha dividida em cotas
  massinha(el) {
    return new Promise(done => {
      el.innerHTML = `<div class="hint">Toque na massinha para dividir</div><div class="dough whole" id="dough" role="button" tabindex="0" aria-label="Massinha"></div><div class="big-num" id="num">1 massinha inteira = o fundo</div><div class="row end" id="gx"></div>`;
      const steps = [[2, '4 pedaços: cada um vale 25%'], [5, '25 pedaços: cada um vale 4%'], [10, '100 pedaços iguais: cada um é 1 cota = 1%']];
      let s = 0;
      const dough = $('#dough'), num = $('#num');
      const cut = () => {
        if (s >= steps.length) return;
        const [n, txt] = steps[s++];
        sfx.pop();
        dough.classList.remove('whole');
        dough.style.gridTemplateColumns = `repeat(${n},1fr)`;
        dough.innerHTML = Array.from({ length: n * n }, (_, k) => `<span data-k="${k}"></span>`).join('');
        num.textContent = txt;
        if (s === steps.length) {
          el.querySelector('.hint').textContent = 'Agora toque em um pedaço: essa é a cota da Patty';
          dough.onclick = e => {
            const sp = e.target.closest('span'); if (!sp || dough.dataset.got) return;
            dough.dataset.got = 1; sp.classList.add('mine'); sfx.good();
            num.textContent = '1 cota de 100 = 1% do fundo';
            $('#gx').innerHTML = `<button class="cta small" id="shrink">E se o fundo valer 20% menos?</button>`;
            $('#shrink').onclick = () => {
              dough.style.transform = 'scale(.8)'; sfx.soft();
              num.textContent = 'Tudo encolhe junto, inclusive o pedaço da Patty.';
              $('#gx').innerHTML = ''; setTimeout(done, 900);
            };
          };
        }
      };
      dough.addEventListener('click', () => { if (s < steps.length) cut(); });
      dough.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') cut(); });
    });
  },
  // 2. Carimbo: a cota vira token + verdade ou mito
  carimbo(el, R) {
    return new Promise(done => {
      el.innerHTML = `<div class="hint">Arraste (ou toque) o pedaço até o carimbo</div><div class="stamp-zone"><div class="piece" id="piece" tabindex="0" role="button" aria-label="Pedaço de massinha: 1 cota">1 cota</div><div class="stamper" id="stamper">Carimbo<br>digital</div></div><div class="big-num" id="num"></div><div class="flips" id="flips"></div>`;
      const piece = $('#piece'), stamper = $('#stamper');
      let dx = 0, dy = 0, drag = false, moved = false, x0 = 0, y0 = 0;
      const finish = () => {
        if (stamper.dataset.done) return; stamper.dataset.done = 1;
        piece.remove(); sfx.plimPlim();
        stamper.outerHTML = `<div class="token">TOKEN<br>#0042<br>= 1 cota</div>`;
        $('#num').textContent = 'A cota ganhou uma representação digital.';
        el.querySelector('.hint').textContent = 'Agora toque nas cartas: verdade ou mito?';
        const flips = $('#flips'); let opened = 0;
        flips.innerHTML = R.flips.map((f, k) => `<div class="flip"><button data-k="${k}">${f.front}</button></div>`).join('');
        flips.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
          const f = R.flips[+b.dataset.k]; if (b.dataset.open) return; b.dataset.open = 1; opened++;
          b.parentElement.classList.add('open'); b.style.transform = 'rotateX(360deg)';
          b.innerHTML = `<span class="tag ${f.ok ? 'v' : 'm'}">${f.ok ? '✓ Verdade.' : '✗ Mito.'}</span>${f.back.replace(/^(Verdade|Mito)\. /, '')}`;
          f.ok ? sfx.good() : sfx.soft();
          if (opened === R.flips.length) setTimeout(done, 600);
        }));
      };
      const over = () => { const a = piece.getBoundingClientRect(), b = stamper.getBoundingClientRect(); return a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom; };
      piece.addEventListener('pointerdown', e => { drag = true; moved = false; x0 = e.clientX - dx; y0 = e.clientY - dy; piece.setPointerCapture(e.pointerId); });
      piece.addEventListener('pointermove', e => { if (!drag) return; dx = e.clientX - x0; dy = e.clientY - y0; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true; piece.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 10}deg)`; stamper.classList.toggle('hot', over()); });
      piece.addEventListener('pointerup', () => { drag = false; if (over() || !moved) { const b = stamper.getBoundingClientRect(), a = piece.getBoundingClientRect(); dx += b.left + b.width / 2 - (a.left + a.width / 2); dy += b.top + b.height / 2 - (a.top + a.height / 2); piece.style.transition = 'transform .35s'; piece.style.transform = `translate(${dx}px,${dy}px) scale(.6)`; setTimeout(finish, 380); } else { dx = dy = 0; piece.style.transition = 'transform .3s'; piece.style.transform = ''; setTimeout(() => (piece.style.transition = ''), 300); } });
      piece.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') finish(); });
    });
  },
  // 3. Chaveiro: onde guardar a frase de recuperação
  chaveiro(el) {
    return new Promise(done => {
      const spots = [
        { e: '📝', t: 'Post-it na geladeira', ok: false, why: 'Qualquer visita lê.' },
        { e: '📸', t: 'Foto na galeria do celular', ok: false, why: 'Se o celular some ou é invadido, a frase vai junto.' },
        { e: '💬', t: 'Mandar pra amiga no WhatsApp', ok: false, why: 'Mensagem pode vazar. E quem tem a frase move os tokens.' },
        { e: '🔐', t: 'Papel guardado num lugar só seu', ok: true, why: 'Isso! Longe da internet e dos olhos dos outros.' },
      ];
      el.innerHTML = `<div class="hint">A Dri anotou a frase de 12 palavras. Onde ela guarda?</div><div class="spots" style="margin-top:26px">${spots.map((s, k) => `<button class="spot" data-k="${k}"><span class="e">${s.e}</span>${s.t}</button>`).join('')}</div><p class="big-num" id="num" style="font-size:16px"></p>`;
      el.querySelectorAll('.spot').forEach(b => b.addEventListener('click', () => {
        const s = spots[+b.dataset.k];
        b.classList.add(s.ok ? 'right' : 'wrong'); b.disabled = true;
        $('#num').textContent = (s.ok ? '✓ ' : '✗ ') + s.why;
        if (s.ok) { sfx.good(); setTimeout(done, 900); } else sfx.soft();
      }));
    });
  },
  // 4. Caderno público: achar a linha da Marta + o que o registro mostra
  caderno(el) {
    return new Promise(done => {
      const rows = [
        ['1041', '0xA7…F2', '0x3C…9B', 2, '12/11 21:38'], ['1042', '0x91…0D', '0xB2…44', 7, '12/11 21:39'], ['1043', '0x3C…9B', '0xE5…1A', 1, '12/11 21:40'],
        ['1044', '0xF0…C3', '0x4A…7E', 5, '12/11 21:41'], ['1045', '0x4A…7E', '0x77…D9', 0, '12/11 21:43'], ['1046', '0xB2…44', '0x4A…7E', 3, '12/11 21:45'],
      ];
      el.innerHTML = `<div class="hint">Carteira da Marta: <b>0x4A…7E</b>. Ache quando ela recebeu <b>5 tokens</b>.</div><div class="ledger">${rows.map((r, k) => `<button class="blk" data-k="${k}"><span class="n">#${r[0]}</span><span>de ${r[1]} → para ${r[2]}</span><span>${r[3]} token${r[3] === 1 ? '' : 's'}</span><span>${r[4]}</span></button>`).join('')}</div><p class="big-num" id="num" style="font-size:16px"></p><div class="flips" id="flips"></div>`;
      el.querySelectorAll('.blk').forEach(b => b.addEventListener('click', () => {
        const k = +b.dataset.k;
        if (k === 3) {
          b.classList.add('right'); sfx.good();
          $('#num').textContent = '✓ Achou! Bloco 1044: 5 tokens para a Marta, 12/11, 21h41.';
          el.querySelector('.hint').textContent = 'E agora: o registro mostra ou não mostra?';
          const f = [['Que a transferência aconteceu?', true, 'Mostra: quem, quanto e quando.'], ['Se o investimento é bom?', false, 'Não mostra. Isso depende do ativo e dos documentos.'], ['Se vai render?', false, 'Não mostra. Ninguém garante rendimento.']];
          let opened = 0;
          $('#flips').innerHTML = f.map((x, j) => `<div class="flip"><button data-j="${j}">${x[0]}</button></div>`).join('');
          $('#flips').querySelectorAll('button').forEach(fb => fb.addEventListener('click', () => {
            if (fb.dataset.open) return; fb.dataset.open = 1; opened++;
            const x = f[+fb.dataset.j]; fb.style.transform = 'rotateX(360deg)';
            fb.innerHTML = `<span class="tag ${x[1] ? 'v' : 'm'}">${x[1] ? '✓' : '✗'}</span>${x[2]}`; x[1] ? sfx.good() : sfx.soft();
            if (opened === f.length) setTimeout(done, 600);
          }));
        } else { b.classList.add('wrong'); sfx.soft(); setTimeout(() => b.classList.remove('wrong'), 700); $('#num').textContent = k === 5 ? 'Essa é para a Marta, mas são 3 tokens.' : 'Essa linha é de outra carteira.'; }
      }));
    });
  },
  // 5. Gangorra do câmbio + porta do resgate
  gangorra(el) {
    return new Promise(done => {
      const N = 20; // R$ 1.000 compram 20 cotas de US$ 10 com dólar a R$ 5,00 (simulação)
      el.innerHTML = `<div class="hint">Simulação: R$ 1.000 = 20 cotas de US$ 10, com o dólar a R$ 5,00</div>
        <div class="sliders" style="margin-top:22px"><label for="px">Preço da cota: <b id="pxv"></b></label><input id="px" type="range" min="8" max="12" step="0.5" value="10">
        <label for="fx">Dólar em reais: <b id="fxv"></b></label><input id="fx" type="range" min="4" max="6" step="0.25" value="5"><div class="ruler" id="ruler"></div></div>
        <div class="saldo" id="saldo"></div>
        <div class="chips">${['Ativo sobe, dólar cai', 'Ativo cai, dólar sobe', 'Preciso resgatar antes do prazo'].map((c, k) => `<button class="chip" data-k="${k}">${c}</button>`).join('')}</div><div id="gate"></div>`;
      const px = $('#px'), fx = $('#fx'), tried = new Set();
      const upd = () => {
        const v = N * +px.value * +fx.value, d = v - 1000;
        $('#pxv').textContent = 'US$ ' + (+px.value).toFixed(2).replace('.', ',');
        $('#fxv').textContent = 'R$ ' + (+fx.value).toFixed(2).replace('.', ',');
        $('#ruler').style.width = (+fx.value / 6) * 100 + '%';
        $('#saldo').innerHTML = `${brl(v)}<small>${d === 0 ? 'igual ao começo' : (d > 0 ? '▲ ' : '▼ ') + brl(Math.abs(d)).replace('R$ ', 'R$ ') + (d > 0 ? ' acima' : ' abaixo') + ' do começo, antes dos custos'}</small>`;
      };
      px.oninput = fx.oninput = () => { upd(); sfx.tick(); $('#gate').innerHTML = ''; };
      el.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
        const k = +c.dataset.k; tried.add(k); c.classList.add('on'); sfx.pop();
        if (k === 0) { px.value = 11; fx.value = 4.5; $('#gate').innerHTML = `<div class="gate">A cota subiu 10% em dólar, mas o dólar caiu 10%. Em reais, quase igual e um pouco abaixo.</div>`; }
        if (k === 1) { px.value = 9; fx.value = 5.5; $('#gate').innerHTML = `<div class="gate">A cota caiu 10%, o dólar subiu 10%. Um efeito quase cancela o outro.</div>`; }
        if (k === 2) { $('#gate').innerHTML = `<div class="gate">🚪 A janela de resgate (fictícia) só abre no fim do trimestre.<br>O saldo existe, mas <b>disponível hoje: R$ 0</b>. Isso é risco de liquidez.</div>`; }
        upd();
        if (tried.size === 3) setTimeout(done, 1200);
      }));
      upd();
    });
  },
};

// ---------- perfil e diversificação ----------
async function profile() {
  wordsMode = 'auto';
  stage(8);
  setDots(5, [0, 1, 2, 3, 4]);
  world && world.setScreen('PERFIL', 'risco e diversificação');
  world && world.focusOn('fran');
  sheet(`<h2>Perfil e diversificação</h2><div class="who"><span><b>Fran, ${W.fran.job.toLowerCase()}:</b> “${W.fran.doubt}”</span></div>
    <p class="say">${TEEN ? 'Antes de pensar em investir, conhece a si mesma. Três perguntas sobre <b>você</b>, sem resposta certa.' : 'Antes de qualquer investimento, vale se conhecer. Três perguntas rápidas sobre <b>você</b>.'}</p><div class="row end"><button class="cta" id="go">Descobrir meu perfil</button></div>`, { lina: 'prancheta' });
  await waitClick('#go');
  let score = 0; const answers = [];
  for (let i = 0; i < PROFILE_QS.length; i++) {
    const P = PROFILE_QS[i];
    sheet(`<h2>Seu perfil · ${i + 1} de 3</h2><h3>${P.q}</h3><p class="small">👉 Não existe certo ou errado: toque no que mais combina com você.</p><div class="opts">${P.options.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}</div>`, { lina: 'prancheta' });
    const k = await new Promise(r => bodyEl.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => { b.classList.add('sel'); sfx.pop(); setTimeout(() => r(+b.dataset.k), 220); })));
    score += k; answers.push(k);
  }
  const prof = PROFILES[score <= 2 ? 0 : score <= 4 ? 1 : 2];
  data.profile = { answers, score, result: prof.key };
  world && world.setShot('main', 1.4);
  sheet(`<h2>Seu perfil</h2><h3>Perfil ${prof.name}</h3><p class="say">${prof.text}</p>
    <div class="box limit"><b class="lbl">Importante</b>Perfil não é sentença nem recomendação. No mundo real, a instituição aplica um questionário próprio (suitability) e o perfil pode mudar com a sua vida.</div>
    <p class="say">${TEEN ? 'Agora o desafio da cesta: imagina que você guardou <b>R$ 1.000</b> (somando mesada, bicos e aniversários) e vai deixar 10 anos. Real, dólar ou metade de cada? Mexe e compara.' : 'Agora o teste da cesta: onde guardar <b>R$ 1.000</b> por 10 anos? Mexa e compare os cenários.'}</p>
    <div class="row end"><button class="cta" id="go">Abrir o simulador</button></div>`, { lina: 'comparando' });
  await waitClick('#go');
  await simulator();
  postTest();
}

function simulator() {
  return new Promise(done => {
    sheet(`<h2>Simulador · números inventados</h2><h3>Tudo em real, tudo em dólar ou dividir?</h3>
      <div class="chips" id="pre">${[['Tudo em real', 0], ['Metade e metade', 50], ['Tudo em dólar', 100]].map(([t, v]) => `<button class="chip" data-v="${v}">${t}</button>`).join('')}</div>
      <div class="sliders"><label for="mix">Parte em dólar: <b id="mixv"></b></label><input id="mix" type="range" min="0" max="100" step="10" value="50"></div>
      <div class="sim-bars" id="bars"></div><div class="range-box" id="rng"></div><div id="lesson"></div>`, { lina: 'comparando', tall: true });
    const mix = $('#mix'), seen = new Set();
    const lo = 700, hi = 1800, pct = v => ((v - lo) / (hi - lo)) * 100;
    const upd = () => {
      const p = +mix.value / 100; seen.add(mix.value);
      $('#mixv').textContent = `${mix.value}% em dólar · ${100 - mix.value}% em real`;
      const vals = SIM.scenarios.map(s => SIM.start * (1 + (1 - p) * s.brl + p * s.usd));
      $('#bars').innerHTML = SIM.scenarios.map((s, k) => {
        const v = vals[k], a = pct(Math.min(v, 1000)), b = pct(Math.max(v, 1000));
        return `<div class="sb"><span>${s.name}</span><span class="track"><span class="zero" style="left:${pct(1000)}%"></span><i style="left:${a}%;width:${b - a}%;background:${v >= 1000 ? 'var(--green)' : 'var(--orange)'}"></i></span><span class="val">${v >= 1000 ? '▲' : '▼'} ${brl(v)}</span></div>`;
      }).join('');
      const mn = Math.min(...vals), mx = Math.max(...vals);
      $('#rng').innerHTML = `Pior cenário: <b>${brl(mn)}</b> · melhor: <b>${brl(mx)}</b><br>Distância entre eles: <b>${brl(mx - mn)}</b>`;
      if (seen.size >= 3 && !$('#lesson').innerHTML) {
        $('#lesson').innerHTML = `<div class="box"><b class="lbl">O que a Lina quer que você note</b>Dividindo entre moedas e ativos, você nunca fica com o pior resultado de cada cenário: fica no meio. A distância entre o melhor e o pior caso diminui. Isso é diversificar.</div>
          <div class="box limit"><b class="lbl">Mas atenção</b>No cenário “Tudo vai mal”, todas as opções perdem. Diversificar reduz o risco, não elimina. E estes números são inventados: não mostram o que vai acontecer.</div>
          <div class="row end"><button class="cta" id="go">Entendi</button></div>`;
        sfx.good(); lina('explicando');
        $('#go').addEventListener('click', () => { data.sim = { triedMixes: [...seen].map(Number), finalMix: +mix.value }; done(); }, { once: true });
      }
    };
    mix.oninput = () => { upd(); sfx.tick(); };
    $('#pre').querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => { mix.value = c.dataset.v; $('#pre').querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === c)); sfx.pop(); upd(); }));
    upd();
  });
}

// ---------- teste final, recado e resultado ----------
async function postTest() {
  stage(9);
  world && world.setScreen(TEEN ? 'DESAFIO FINAL' : 'PROVA FINAL', TEEN ? 'QG secreto' : 'sala secreta');
  await runTest(POST_TEST, data.post, { title: 'Prova final', pose: 'prancheta',
    intro: TEEN ? { h: 'Prova final (sem pressão)', p: '5 situações novas, parecidas com o aquecimento. Usa o que você treinou. No fim eu mostro o seu antes e depois.' } : { h: 'Última missão da noite', p: '5 situações novas, parecidas com o aquecimento. Responda com o que você treinou. No fim, eu mostro o antes e o depois.' } });
  teachBack();
}

async function teachBack() {
  sheet(`<h2>Seu recado</h2><h3>${TEEN ? 'Explica pra sua melhor amiga, do seu jeito' : 'Explique para uma amiga, com suas palavras'}</h3>
    <p class="say">${TEEN ? 'Como se fosse um áudio no zap: o que é uma cota tokenizada, o que ela <b>não</b> garante e uma pergunta que você faria antes de colocar dinheiro.' : 'O que é uma cota tokenizada, o que ela <b>não</b> garante e uma pergunta que você faria antes de investir.'}</p>
    <label for="teach" class="small">Pode escrever do seu jeito, sem medo de errar.</label><textarea id="teach" placeholder="Uma cota tokenizada é…"></textarea>
    <div class="row"><button class="cta" id="go" disabled>Enviar recado</button><button class="cta ghost small" id="voice">Vou falar em voz alta</button></div>`, { lina: 'pensando' });
  const ta = $('#teach'), go = $('#go');
  ta.addEventListener('input', () => { go.disabled = ta.value.trim().length < 20; });
  const how = await new Promise(r => { go.addEventListener('click', () => r('text')); $('#voice').addEventListener('click', () => r('voice')); });
  data.teach = how === 'text' ? ta.value.trim() : '(explicação em voz alta para quem aplicou o teste)';
  sheet(`<h2>Seu recado</h2><h3>Confira o que apareceu na sua explicação</h3>
    <div class="checks">
      <label><input type="checkbox" value="direito">Falei que é uma parte de um fundo ou ativo, com direitos descritos nos documentos</label>
      <label><input type="checkbox" value="naogarante">Falei algo que o token não garante (lucro, resgate rápido, existência do ativo)</label>
      <label><input type="checkbox" value="pergunta">Falei um risco ou uma pergunta antes de investir (câmbio, resgate, quem guarda)</label>
    </div>
    <details class="box ex"><summary>Ver o recado da Lina</summary><p>“Uma cota tokenizada é um pedacinho de um fundo, representado por um token digital. O que eu tenho direito está nos documentos da oferta. O token não garante lucro, nem que eu consiga resgatar quando quiser. Antes de investir, eu perguntaria: quando posso resgatar e quem guarda o ativo?”</p></details>
    <div class="row end"><button class="cta" id="go">Ver meu resultado</button></div>`, { lina: 'explicando' });
  await waitClick('#go');
  data.selfCheck = [...bodyEl.querySelectorAll('input:checked')].map(i => i.value);
  result();
}

function alertBox(t) { caption(t); setTimeout(() => caption(''), 5000); }
function result() {
  stage(0); ended = true;
  const pre = data.pre.filter(a => a.correct).length, post = data.post.filter(a => a.correct).length;
  const mins = Math.max(1, Math.round(elapsed() / 60000));
  data.durationMin = mins; data.finishedAt = new Date().toISOString();
  setDots(-1, [0, 1, 2, 3, 4, 5]);
  world && world.setScreen('VOCÊ ENTENDE', `${post} de 5 na prova final`);
  world && world.setShot('main', 1.5); world && world.celebrate();
  sfx.good(); confetti(90);
  const rows = Object.keys(CONCEPT_LABEL).map(c => {
    const a = data.pre.find(x => x.concept === c), b = data.post.find(x => x.concept === c);
    const m = x => !x ? '— não fez' : x.correct ? '✓ acertou' : (x.answer === -1 ? '… não sabia' : '✗ errou');
    return `<tr><td>${CONCEPT_LABEL[c]}</td><td>${m(a)}</td><td>${m(b)}</td></tr>`;
  }).join('');
  const review = data.post.filter(a => !a.correct).map(a => CONCEPT_LABEL[a.concept]);
  sheet(`<h2>Resultado</h2><h3>${post >= pre ? (TEEN ? 'Olha a sua evolução! 🚀' : 'Uau, olha o caminho que você fez!') : (TEEN ? 'Você foi até o fim, isso conta muito!' : 'Você chegou até o fim!')}</h3>
    <div class="score"><div>Antes<b>${pre}/5</b></div><div>Depois<b>${post}/5</b></div><div>Tempo<b>${mins}′</b></div></div>
    <table class="cmp"><thead><tr><th>Conceito</th><th>Antes</th><th>Depois</th></tr></thead><tbody>${rows}</tbody></table>
    ${review.length ? `<div class="box limit"><b class="lbl">Para revisar</b>${review.join(', ')}. Abra o glossário (botão Aa) para relembrar.</div>` : `<div class="box"><b class="lbl">Para revisar</b>Nada pendente na prova final. 🎉</div>`}
    <div class="box ex"><b class="lbl">Leve com você: perguntas antes de investir</b><ul class="ask">${ASK_BEFORE.map(q => `<li>${q}</li>`).join('')}</ul>Desconfie de promessa de retorno garantido ou de quem pede sua frase de recuperação.</div>
    <div class="box"><b class="lbl">${TEEN ? 'E se elas tivessem aprendido isso na sua idade?' : 'E se elas tivessem aprendido isso aos 15?'}</b>Em Curiosidades, cada uma das 12 mostra como foi a vida dela e como poderia ter sido se tivesse aprendido cedo (simulação, sem promessa de resultado).</div>
    <div class="box mission"><b class="lbl">📝 Sua fichinha de casa</b>O que você aprendeu, seu recado, as palavras novas e uma tarefinha para fazer em casa.
      <div class="row"><button class="cta small" id="dlPdf">Baixar em PDF</button><button class="cta ghost small" id="dlDoc">Baixar em Word</button></div></div>
    <div class="row"><button class="cta ghost small" id="curioEnd">✨ Curiosidades: a vida delas</button><button class="cta ghost small" id="again">Recomeçar</button></div>
    <details class="box tester"><summary>Para quem aplica o teste (ficha anônima)</summary>
      <label class="small" for="code">Código da participante (sem nome)</label><input type="text" id="code" placeholder="Ex.: P01" maxlength="8" autocomplete="off">
      <label class="small" for="tDiff">Dificuldade observada</label><textarea id="tDiff" rows="2" placeholder="Ex.: demorou para entender câmbio"></textarea>
      <label class="small" for="tAdj">Ajuste feito na experiência</label><textarea id="tAdj" rows="2" placeholder="Ex.: incluímos o cartão da palavra “ativo”"></textarea>
      <div class="row"><button class="cta small" id="dlTester">Baixar ficha anônima (PDF)</button></div></details>
    <p class="small">Experiência educativa. Personagens, ofertas e números são fictícios. Não é recomendação de investimento nem promessa de rentabilidade. Fontes: CVM / Portal do Investidor.</p>`, { lina: 'comemorando', tall: true });
  const F = () => import('./ficha.js?v=13');
  const busy = async (btn, fn) => { const t = btn.textContent; btn.disabled = true; btn.textContent = 'Preparando…'; try { await fn(); } catch (e) { console.warn(e); alertBox('Não deu para gerar o arquivo agora. Tente de novo.'); } btn.disabled = false; btn.textContent = t; };
  $('#dlPdf').addEventListener('click', e => busy(e.currentTarget, async () => { const m = await F(); await m.downloadPDF(m.homeSheet(data), 'minha-fichinha-de-casa.pdf'); }));
  $('#dlDoc').addEventListener('click', e => busy(e.currentTarget, async () => { const m = await F(); m.downloadDoc(m.homeSheet(data), 'minha-fichinha-de-casa.doc'); }));
  $('#dlTester').addEventListener('click', e => busy(e.currentTarget, async () => {
    data.code = ($('#code').value || 'P??').trim().slice(0, 8);
    const m = await F(); await m.downloadPDF(m.testerSheet(data, { difficulty: $('#tDiff').value.trim(), adjust: $('#tAdj').value.trim() }), `ficha-anonima-${data.code}.pdf`);
  }));
  $('#curioEnd').addEventListener('click', () => openCurio());
  $('#again').addEventListener('click', () => location.reload());
}
