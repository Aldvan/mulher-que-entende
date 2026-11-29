// Curiosidades: a vida de cada uma das 12 (acesso opcional, fora do percurso de 15 minutos).
// O "vídeo" é a cena 3D do lugar de trabalho dela, com legendas, rodando em loop.
import { WOMEN, STORIES, CHANGES } from './content.js?v=10';
import { TEEN_WOMEN, IF_LEARNED, savedSince16 } from './teen.js?v=10';
const job = w => w.adultJob || w.job;
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

const $ = s => document.querySelector(s);
let getWorld = null, onClose = null, timers = [], current = -1, playing = true;

export function initCurio(opts) { getWorld = opts.getWorld; onClose = opts.onClose; }

function clearTimers() { timers.forEach(clearTimeout); timers = []; }

export async function openCurio() {
  const el = $('#curio');
  el.hidden = false; document.body.classList.add('curio-open');
  showGrid();
}

function showGrid() {
  stopFilm();
  current = -1;
  const el = $('#curio');
  el.classList.remove('detail');
  el.innerHTML = `<header class="cu-head"><div><p class="cu-k">Curiosidades · acesso livre, fora do percurso</p><h2>A vida delas</h2></div><button class="cta ghost small" id="cuClose">✕ Fechar</button></header>
    <p class="cu-intro">Doze mulheres que trabalham, têm alguma reserva e nunca investiram fora do país. Toque em uma para ver o dia a dia dela, a dificuldade do trabalho e onde ela guarda o dinheiro hoje.</p>
    <div class="cu-grid">${WOMEN.map((w, i) => `<button class="cu-card" data-i="${i}" style="--c1:${w.bg[0]};--c2:${w.bg[1]}"><img src="img/women/${w.id}.webp" alt="" loading="lazy" onerror="this.remove()"><span><b>${w.name}</b>${job(w)}<small>${STORIES[w.id].city}</small></span></button>`).join('')}</div>
    <p class="cu-fine">Personagens, histórias e números são fictícios. Nada aqui é recomendação de investimento.</p>`;
  $('#cuClose').addEventListener('click', closeCurio);
  el.querySelectorAll('.cu-card').forEach(b => b.addEventListener('click', () => showDetail(+b.dataset.i)));
  el.scrollTop = 0;
}

function showDetail(i) {
  current = i;
  const w = WOMEN[i], s = STORIES[w.id];
  const el = $('#curio');
  el.classList.add('detail');
  el.innerHTML = `<header class="cu-head"><button class="cta ghost small" id="cuBack">← Todas</button><button class="cta ghost small" id="cuClose">✕ Fechar</button></header>
    <div class="cu-video" style="--c1:${w.bg[0]};--c2:${w.bg[1]}"><div class="cu-cell" id="cuCell"></div><p class="cu-cap" id="cuCap" aria-live="polite"></p>
      <div class="cu-vctl"><button class="icon" id="cuPlay" aria-label="Pausar vídeo">⏸</button><button class="icon" id="cuReplay" aria-label="Assistir de novo">↺</button></div></div>
    <article class="cu-body">
      <h2>${w.name}, ${s.age} anos</h2><p class="cu-k">${job(w)} · ${s.city}</p>
      <div class="box"><b class="lbl">O dia a dia</b>${s.life}</div>
      <div class="box limit"><b class="lbl">A dificuldade do trabalho</b>${s.hard}</div>
      <div class="box ex"><b class="lbl">Onde ela guarda o dinheiro hoje</b>${s.money}</div>
      <div class="box"><b class="lbl">O que ela quer entender</b>${s.goal}</div>
      <h3>E se ela mudasse?</h3><p class="small">Toque numa opção para ver o que aconteceria (simulação educativa).</p>
      <div class="chips" id="cuChips">${CHANGES.map(c => `<button class="chip" data-k="${c.k}">${c.label}</button>`).join('')}</div>
      <div id="cuChange" aria-live="polite"></div>
      <h3>E se ela tivesse aprendido isso aos 15?</h3>
      <div class="box"><b class="lbl">Aos ${TEEN_WOMEN[w.id].age} anos</b>${TEEN_WOMEN[w.id].school}. A dúvida dela seria: “${TEEN_WOMEN[w.id].doubt}”</div>
      <div class="cu-ifs"><div class="box limit"><b class="lbl">Como foi</b>${IF_LEARNED[w.id].was}</div><div class="box ex"><b class="lbl">Como poderia ter sido</b>${IF_LEARNED[w.id].could}</div></div>
      ${(() => { const r = savedSince16(IF_LEARNED[w.id].monthly, s.age); return `<div class="box"><b class="lbl">Só a conta do guardar</b>Separando ${brl(IF_LEARNED[w.id].monthly)} por mês dos 16 aos ${s.age} anos, seriam ${r.months} meses e <b>${brl(r.total)} guardados</b>, sem contar rendimento. Investido, esse valor poderia ter subido ou caído: nenhum investimento garante resultado. A maior diferença seria saber as perguntas certas e fugir de golpe.</div>`; })()}
      <p class="cu-motto">“Preciso fazer o meu primeiro investimento internacional.”<small>— ${w.name}, antes de entrar na Sala Secreta</small></p>
      <div class="row"><button class="cta ghost small" id="cuPrev">← ${WOMEN[(i + 11) % 12].name}</button><button class="cta small" id="cuNext">${WOMEN[(i + 1) % 12].name} →</button></div>
      <p class="cu-fine">História e números fictícios. Não é recomendação de investimento.</p>
    </article>`;
  el.scrollTop = 0;
  $('#cuBack').addEventListener('click', showGrid);
  $('#cuClose').addEventListener('click', closeCurio);
  $('#cuPrev').addEventListener('click', () => showDetail((i + 11) % 12));
  $('#cuNext').addEventListener('click', () => showDetail((i + 1) % 12));
  $('#cuReplay').addEventListener('click', () => film(i));
  $('#cuPlay').addEventListener('click', e => {
    playing = !playing; const W = getWorld();
    if (W) playing ? W.resume() : W.pause();
    e.currentTarget.textContent = playing ? '⏸' : '▶'; e.currentTarget.setAttribute('aria-label', playing ? 'Pausar vídeo' : 'Continuar vídeo');
    if (playing && !timers.length) film(i);
    if (!playing) clearTimers();
  });
  el.querySelectorAll('#cuChips .chip').forEach(b => b.addEventListener('click', () => {
    el.querySelectorAll('#cuChips .chip').forEach(x => x.classList.toggle('on', x === b));
    const c = CHANGES.find(x => x.k === b.dataset.k);
    $('#cuChange').innerHTML = `<div class="box ${c.k === 'internacional' ? 'ex' : ''}">${c.text(w, s)}</div>`;
  }));
  playing = true;
  film(i);
}

function film(i) {
  clearTimers();
  const w = WOMEN[i], s = STORIES[w.id], W = getWorld();
  const cap = t => { const c = $('#cuCap'); if (c) { c.textContent = t; c.classList.remove('in'); void c.offsetWidth; c.classList.add('in'); } };
  if (W) { W.resume(); const cells = []; cells[i] = $('#cuCell'); W.startMontage(cells); }
  const beats = [
    [0, () => cap(`${w.name}, ${s.age} anos. ${job(w)} em ${s.city}.`)],
    [3600, () => cap(s.life)],
    [8000, () => cap(s.hard)],
    [12400, () => { W && W.montageBip(); cap(`Onde ela guarda o dinheiro hoje: ${s.money}`); }],
    [18000, () => cap('“Preciso fazer o meu primeiro investimento internacional.”')],
    [22500, () => film(i)],
  ];
  beats.forEach(([t, f]) => timers.push(setTimeout(() => { if (current === i && playing) f(); }, t)));
}

function stopFilm() { clearTimers(); }

export function closeCurio() {
  stopFilm(); current = -1;
  const el = $('#curio'); el.hidden = true; el.innerHTML = ''; document.body.classList.remove('curio-open');
  onClose && onClose();
}
